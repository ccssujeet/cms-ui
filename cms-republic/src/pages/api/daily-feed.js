export default async function handler(req, res) {
  try {
    const cacheKey = req.query._
    
    const baseUrl =
      'https://rss.oneindia.com/scripts/cms/prContentApi.php?publisherId=Q8R9S1T2&pageSize=30&pageNum=1&version=1'
    const targetUrl = cacheKey ? `${baseUrl}&_=${cacheKey}` : baseUrl

    // We'll try Googlebot UA first using native fetch
    let response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)'
      }
    })

    let xmlContent = await response.text()

    // If Cloudflare blocked it, try the proxy as a fallback
    if (response.status !== 200 || xmlContent.includes('Cloudflare') || !xmlContent.includes('<?xml')) {
      const proxyUrl =
        'https://api.allorigins.win/get?url=' +
        encodeURIComponent(
          'https://rss.oneindia.com/scripts/cms/prContentApi.php?publisherId=Q8R9S1T2&pageSize=30&pageNum=1&version=1'
        )
      const proxyResponse = await fetch(proxyUrl)
      const proxyData = await proxyResponse.json()
      xmlContent = proxyData.contents
    }

    if (!xmlContent || !xmlContent.includes('<?xml')) {
      throw new Error('Invalid XML received.')
    }

    res.setHeader('Content-Type', 'text/xml')
    res.status(200).send(xmlContent)
  } catch (error) {
    console.error('Error fetching RSS:', error.message)
    res.status(500).json({ error: 'Failed to fetch RSS feed', details: error.message })
  }
}
