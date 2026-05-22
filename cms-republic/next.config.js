const path = require('path')

module.exports = {
  staticPageGenerationTimeout: 120,

  trailingSlash: true,

  reactStrictMode: false,

  eslint: {
    ignoreDuringBuilds: true,
  },
  publicRuntimeConfig: {
    IMAGEURL: process.env.NEXT_PUBLIC_IMAGEURL,
    API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    CMS_API_BASE_PATH: process.env.NEXT_PUBLIC_CMS_API_BASE_PATH,
    EN_PREVIEW_API_BASE_URL: process.env.NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL,
    HI_PREVIEW_API_BASE_URL: process.env.NEXT_PUBLIC_HI_PREVIEW_API_BASE_URL,
    SOCKET_SERVER_URL: process.env.NEXT_PUBLIC_SOCKET_SERVER_URL,
    IMAGE_DOMAIN_URL: process.env.NEXT_PUBLIC_IMAGE_DOMAIN_URL,
    DAILY_FEED_CATEGORY_ID: process.env.NEXT_PUBLIC_DAILY_FEED_CATEGORY_ID,
    DAILY_FEED_CHANNEL_ID: process.env.NEXT_PUBLIC_DAILY_FEED_CHANNEL_ID,
  },
  
  webpack: config => {
    config.resolve.alias = {
      ...config.resolve.alias,
      apexcharts: path.resolve(
        __dirname,
        './node_modules/apexcharts-clevision'
      )
    }

    return config
  },

  images: {
    domains: [
      'storage.googleapis.com',
      'cdn.jwplayer.com',
      'img.republicworld.com'
    ]
  }
}