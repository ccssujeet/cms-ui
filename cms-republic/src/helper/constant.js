const MODULES = {
  ACCOUNTS_AND_ACCESS_MANAGER: {
    key: 'accounts-and-access-manager',
    display: 'Accounts and Access Manager',
    visibility: true
  },
  CATEGORY_MANAGER: {
    key: 'category-manager',
    display: 'Category Manager',
    visibility: true
  },
  WRITING_STORY: {
    key: 'writing-story',
    display: 'Writing Story',
    visibility: true
  },
  AGENCY_STORY: {
    key: 'agency-story',
    display: 'Agency Story',
    visibility: true
  },
  ASSIGN_STORY: {
    key: 'assign-story',
    display: 'Assign Story',
    visibility: true
  },
  WRITERS_DASHBOARD: {
    key: 'writers-dashboard',
    display: 'Writers Dashboard',
    visibility: true
  },
  EDITOR_DASHBOARD: {
    key: 'editor-dashboard',
    display: 'Editor Dashboard',
    visibility: true
  },
  DEBATES: {
    key: 'debates',
    display: 'Debates',
    visibility: true
  },
  POLL_MANAGER: {
    key: 'poll-manager',
    display: 'Poll Manager',
    visibility: true
  },
  BREAKING_NEWS: {
    key: 'breaking-news',
    display: 'Breaking News',
    visibility: true
  },
  GLOBAL_BREAKING_NEWS: {
    key: 'gobal-breaking-news',
    display: 'Global Breaking News',
    visibility: true
  },
  PAGE_MANAGER: {
    key: 'page-manager',
    display: 'Page Manager',
    visibility: true
  },
  IMAGE_BANK_MANAGER: {
    key: 'image-bank-manager',
    display: 'Image Bank Manager',
    visibility: true
  },
  VIDEO_BANK_MANAGER: {
    key: 'video-bank-manager',
    display: 'Video Bank Manager',
    visibility: true
  },
  ERROR_LOGS: {
    key: 'error-logs',
    display: 'Error Logs',
    visibility: true
  },
  REDIRECT_URL_MANAGER: {
    key: 'redirect-url-manager',
    display: 'Redirect Url Manager',
    visibility: true
  },
  QUICKS: {
    key: 'quicks',
    display: 'Quicks',
    visibility: true
  },
  STICKER: {
    key: 'sticker',
    display: 'Sticker',
    visibility: true
  },
  PREFIX: {
    key: 'prefix',
    display: 'Prefix',
    visibility: true
  },
  TAG_MANAGER: {
    key: 'tag-manager',
    display: 'Tag Manager',
    visibility: true
  },
  DISCLAIMER_MANAGER: {
    key: 'disclaimer-manager',
    display: 'Disclaimer Manager',
    visibility: true
  },
  PLAYLIST_MANAGER: {
    key: 'playlist-manager',
    display: 'Playlist Manager',
    visibility: true
  },
  NOTIFICATION: {
    key: 'notification',
    display: 'Notification',
    visibility: true
  },
  ARTICLES_REPORT: {
    key: 'articles',
    display: 'Articles Report',
    visibility: true
  },
  STATIC_PAGES: {
    key: 'static-pages',
    display: 'Static Pages',
    visibility: true
  },
  MENU_MANAGER: {
    key: 'menu-manager',
    display: 'Menu Manager',
    visibility: true
  },
  SPONSOR_MANAGER: {
    key: 'sponsor-manager',
    display: 'Sponsor Manager',
    visibility: true
  },
  STORY_HISTORY_LOGS: {
    key: 'story-history-logs',
    display: 'Change History Logs',
    visibility: true
  },
  DOMAIN: {
    key: 'domain',
    display: 'Domain',
    visibility: true
  },
  TEMPLATE: {
    key: 'template',
    display: 'Template',
    visibility: true
  },
  CACHE_MANAGER: {
    key: 'cache-manager',
    display: 'Cache Manager',
    visibility: true
  },
  OPERATION_LOG: {
    key: 'operation-log',
    display: 'Operation Log',
    visibility: true
  },
  USER_PROFILE: {
    key: 'profile',
    display: 'Profile',
    visibility: false
  },
  USER_PROFILE_REQUEST: {
    key: 'profile-request',
    display: 'Profile Request',
    visibility: true
  },
  COMPANY_DOCUMENT:{
    key: 'company-document',
    display: 'Company Document',
    visibility: false
  },
  DAILY_FEED: {
    key: 'daily-feed',
    display: 'Daily Feed',
    visibility: true
  },
  PLAYER_MANAGER: {
    key: 'player-manager',
    display: 'Player Manager',
    visibility: true
  },
  ADS_FILE: {
    key: 'ads-file',
    display: 'Ads File',
    visibility: true
  },
  HELP_CENTER: {
    key: 'help-center',
    display: 'Help Center',
    visibility: true
  },
  FILE_BANK_LIST: {
    key: 'file-bank-manager',
    display: 'File Bank Manager',
    visibility: true
  },
  CAREER: {
    key: 'career',
    display: 'Career',
    visibility: true
  },
  CAREER_LOGS: {
    key: 'career-logs',
    display: 'Career Logs',
    visibility: true
  },
  SYNC_PERMISSIONS: {
    key: 'sync-permissions',
    display: 'Sync Permissions',
    visibility: true
  },
}

const getDefaultPermission = role => {
  const permissions = {}

  return permissions[role] || []
}

export { MODULES as permissionsList, getDefaultPermission }

export const SELCTION_PHASE = {
  APPLIED: { key: 'applied', display: 'Applied' },
  INTERVIEW: { key: 'interview', display: 'Interview' },
  SELECTED: { key: 'selected', display: 'Selected' },
  REJECTED: { key: 'rejected', display: 'Rejected' },
  OFFERED: { key: 'offered', display: 'Offered' },
}