import { getRuntimeEnv } from 'src/utils/runtimeEnv'
function isValidURL(url) {
  // Create a temporary <a> element
  const tempElement = document.createElement('a')
  tempElement.href = url

  // Check if the URL is valid
  return tempElement.href === url
}

function convertToRelativePath(url) {
  if (isValidURL(url)) {
    const urlObj = new URL(url)
    let { pathname } = urlObj

    // Remove leading "/api" if present
    pathname = pathname.replace(/^\/api/, '')

    return pathname
  } else {
    return url
  }
}

function convertToCompleteUrl(path) {
  const host = getRuntimeEnv('NEXT_PUBLIC_IMAGEURL')

  // Remove leading "/" if present
  const sanitizedPath = path.replace(/^\//, '')

  return host + '/' + sanitizedPath
}

export { convertToCompleteUrl, convertToRelativePath }
