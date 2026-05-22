import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Chip from '@mui/material/Chip'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import moment from 'moment'
import toast from 'react-hot-toast'
import { auth_axios } from 'src/services/config/apiConfig'

const BASE_URL = getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL')

const DAILY_FEED_BASE = `${getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL')}daily-feed`

const DailyFeedManager = () => {
  const router = useRouter()
  const [items, setItems] = useState([])
  const [channelDetails, setChannelDetails] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [categoryName, setCategoryName] = useState('')

  const fixedCategoryId = getRuntimeEnv('NEXT_PUBLIC_DAILY_FEED_CATEGORY_ID')
  const fixedChannelId = getRuntimeEnv('NEXT_PUBLIC_DAILY_FEED_CHANNEL_ID')

  const fetchFeed = async (isManualRefresh = false) => {
    if (isManualRefresh) setLoading(true)
    try {
      const response = await fetch('/api/daily-feed')

      if (!response.ok) {
        throw new Error('Failed to fetch XML data. Status: ' + response.status)
      }

      const xmlText = await response.text()
      const parser = new DOMParser()
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml')

      // Extract channel details
      const channelNode = xmlDoc.querySelector('channel')
      if (channelNode) {
        const getChannelText = tag => channelNode.querySelector(tag)?.textContent || ''
        setChannelDetails({
          title: getChannelText('title'),
          link: getChannelText('link'),
          description: getChannelText('description')
        })
      }

      const itemNodes = xmlDoc.querySelectorAll('item, entry')

      const parsedItems = Array.from(itemNodes).map((node, index) => {
        const getTagText = tag => {
          const el = node.querySelector(tag) || node.getElementsByTagName(tag)[0]

          return el ? el.textContent.trim() : ''
        }

        let title = getTagText('title') || 'No Title'
        let link = getTagText('link') || '#'
        let desc = getTagText('description') || getTagText('summary') || ''

        // try to get content:encoded
        let contentNode =
          node.getElementsByTagNameNS('*', 'encoded')[0] || node.getElementsByTagName('content:encoded')[0]
        let contentHtml = contentNode ? contentNode.textContent.trim() : getTagText('content') || desc
        let contentText = contentHtml.replace(/<[^>]+>/g, '').trim()

        // Attempt to extract image
        let imgUrl = ''

        const mediaThumbnail =
          node.getElementsByTagNameNS('*', 'thumbnail')[0] ||
          node.getElementsByTagName('media:thumbnail')[0] ||
          node.querySelector('thumbnail')
        const enclosure = node.querySelector('enclosure')
        if (mediaThumbnail) {
          imgUrl = mediaThumbnail.getAttribute('url') || ''
        } else if (enclosure && enclosure.getAttribute('type')?.includes('image')) {
          imgUrl = enclosure.getAttribute('url') || ''
        } else {
          // fallback extract from HTML
          const imgMatch = contentHtml.match(/<img[^>]+src="([^">]+)"/)
          if (imgMatch) imgUrl = imgMatch[1]
        }

        return {
          id: index + 1,
          story: `daily-feed`,
          headline: title,
          link: link,
          path: fixedCategoryId,
          info: desc.substring(0, 100) + (desc.length > 100 ? '...' : ''),
          dates: getTagText('pubDate') || getTagText('updated') || getTagText('published') || '',
          status: 'Published',

          // Store raw for editing
          rawDescription: desc,
          rawContent: contentHtml,
          rawContentText: contentText,
          rawImageUrl: imgUrl
        }
      })

      setItems(parsedItems)

      // Auto Publish Logic
      if (parsedItems.length > 0) {
        try {
          const payload = {
            lang: 'E',
            items: parsedItems.map(item => ({
              title: item.headline,
              link: item.link,
              description: item.rawDescription,
              content: item.rawContent,
              contentText: item.rawContentText,
              imageUrl: item.rawImageUrl,
              pubDate: item.dates ? moment(item.dates).toISOString() : new Date().toISOString(),
              categoryId: fixedCategoryId,
              channelId: fixedChannelId,
              status: 'ACTIVE',
              publish: true,
              type: 'daily-feed'
            }))
          }
          await auth_axios.post(DAILY_FEED_BASE, payload)
          console.log('Auto-publish completed successfully.')
        } catch (autoPublishErr) {
          console.error(
            'Auto-publish error (backend may have rejected duplicates):',
            autoPublishErr?.response?.data || autoPublishErr.message
          )
        }
      }
    } catch (err) {
      console.error('Feed fetch error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchCategoryName = async () => {
      try {
        const catRes = await auth_axios.get(`${BASE_URL}/category`)
        let fetchedCats = []
        if (catRes.data?.data?.data) fetchedCats = catRes.data.data.data
        else if (Array.isArray(catRes.data)) fetchedCats = catRes.data
        else if (catRes.data?.data) fetchedCats = catRes.data.data

        const matchingCat = fetchedCats.find(c => c._id === fixedCategoryId || c.id === fixedCategoryId)
        if (matchingCat) {
          setCategoryName(matchingCat.name || matchingCat.title || matchingCat.frontend_name || fixedCategoryId)
        }
      } catch (err) {
        console.error('Error fetching category name', err)
      }
    }

    fetchCategoryName()
    fetchFeed()

    // Auto-refresh every 1 minute (60000 ms)
    const interval = setInterval(() => {
      fetchFeed()
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  const handleEditClick = row => {
    sessionStorage.setItem('dailyFeedEditItem', JSON.stringify(row))
    router.push(`/daily-feed/${row.id}`)
  }

  const columns = [
    {
      flex: 0.1,
      minWidth: 100,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }) => (
        <Tooltip title='Edit / Publish'>
          <IconButton onClick={() => handleEditClick(row)} color='primary'>
            <Icon icon='streamline-emojis:writing-hand-2' fontSize={20} />
          </IconButton>
        </Tooltip>
      )
    },
    {
      flex: 0.1,
      minWidth: 120,
      field: 'story',
      headerName: 'Story Type',
      renderCell: ({ row }) => (
        <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>
          {row.story}
        </Typography>
      )
    },
    {
      flex: 0.25,
      minWidth: 250,
      field: 'headline',
      headerName: 'Headline',
      renderCell: ({ row }) => (
        <Typography
          variant='body2'
          sx={{
            fontWeight: 500,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {row.headline}
        </Typography>
      )
    },
    {
      flex: 0.15,
      minWidth: 150,
      field: 'path',
      headerName: 'Category',
      renderCell: ({ row }) => (
        <Chip label={categoryName || row.path} size='small' color='secondary' variant='outlined' />
      )
    },
    {
      flex: 0.2,
      minWidth: 200,
      field: 'info',
      headerName: 'Info',
      renderCell: ({ row }) => (
        <Typography
          variant='body2'
          color='textSecondary'
          sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {row.info}
        </Typography>
      )
    },
    {
      flex: 0.15,
      minWidth: 150,
      field: 'dates',
      headerName: 'Dates',
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography variant='body2'>{row.dates ? moment(row.dates).format('DD MMM YYYY') : 'N/A'}</Typography>
          <Typography variant='caption' color='textSecondary'>
            {row.dates ? moment(row.dates).format('hh:mm A') : ''}
          </Typography>
        </Box>
      )
    },
    {
      flex: 0.1,
      minWidth: 120,
      field: 'status',
      headerName: 'Status',
      renderCell: ({ row }) => <Chip label={row.status} size='small' color='success' />
    }
  ]

  return (
    <Box sx={{ p: 4 }}>
      {channelDetails && (
        <Card sx={{ mb: 6 }}>
          <CardContent>
            <Typography variant='h5' color='primary' gutterBottom>
              {channelDetails.title}
            </Typography>
            {channelDetails.description && (
              <Typography variant='body1' color='textSecondary' gutterBottom>
                {channelDetails.description}
              </Typography>
            )}
            {channelDetails.link && (
              <Typography variant='body2'>
                <a
                  href={channelDetails.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{ color: 'inherit', textDecoration: 'underline' }}
                >
                  {channelDetails.link}
                </a>
              </Typography>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant='h6' gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2, m: 0 }}>
              <Icon icon='mdi:rss-box' fontSize={28} color='primary' />
              Daily Feed Items
            </Typography>
            <Button
              variant='outlined'
              size='small'
              startIcon={<Icon icon='mdi:refresh' />}
              onClick={() => fetchFeed(true)}
              disabled={loading}
            >
              Refresh
            </Button>
          </Box>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color='error' sx={{ my: 2 }}>
              Error loading feed: {error}
            </Typography>
          ) : (
            <Box sx={{ height: 600, width: '100%', mt: 4 }}>
              <DataGrid
                rows={items}
                columns={columns}
                disableRowSelectionOnClick
                pageSizeOptions={[10, 25, 50]}
                initialState={{
                  pagination: {
                    paginationModel: { pageSize: 10, page: 0 }
                  }
                }}
              />
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}

export default DailyFeedManager
