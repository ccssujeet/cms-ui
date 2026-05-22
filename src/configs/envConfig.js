import getConfig from 'next/config';

const { publicRuntimeConfig } = getConfig() || { publicRuntimeConfig: {} };

export const ENV = {
  IMAGEURL: publicRuntimeConfig.IMAGEURL || process.env.NEXT_PUBLIC_IMAGEURL,
  API_BASE_URL: publicRuntimeConfig.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL,
  CMS_API_BASE_PATH: publicRuntimeConfig.CMS_API_BASE_PATH || process.env.NEXT_PUBLIC_CMS_API_BASE_PATH,
  EN_PREVIEW_API_BASE_URL: publicRuntimeConfig.EN_PREVIEW_API_BASE_URL || process.env.NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL,
  HI_PREVIEW_API_BASE_URL: publicRuntimeConfig.HI_PREVIEW_API_BASE_URL || process.env.NEXT_PUBLIC_HI_PREVIEW_API_BASE_URL,
  SOCKET_SERVER_URL: publicRuntimeConfig.SOCKET_SERVER_URL || process.env.NEXT_PUBLIC_SOCKET_SERVER_URL,
  IMAGE_DOMAIN_URL: publicRuntimeConfig.IMAGE_DOMAIN_URL || process.env.NEXT_PUBLIC_IMAGE_DOMAIN_URL,
  DAILY_FEED_CATEGORY_ID: publicRuntimeConfig.DAILY_FEED_CATEGORY_ID || process.env.NEXT_PUBLIC_DAILY_FEED_CATEGORY_ID,
  DAILY_FEED_CHANNEL_ID: publicRuntimeConfig.DAILY_FEED_CHANNEL_ID || process.env.NEXT_PUBLIC_DAILY_FEED_CHANNEL_ID,
};