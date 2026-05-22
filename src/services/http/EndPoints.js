import { STORY_ACTION } from 'src/components/writingStory/utils'
import { BOOLEAN_STATUS } from 'src/utils/Constants'

export const USER_DETAILS = 'admin/me'

export const LOGIN = 'admin/login'

export const GET_USERS = (status, email, accountType, domain, page, size, type, fields) => {
  let url = `admin/get?`

  if (status) {
    url += `&status=${status}`
  }
  if (email) {
    url += `&email=${email}`
  }
  if (accountType) {
    url += `&accountType=${accountType}`
  }
  if (domain) {
    url += `&domain=${domain}`
  }
  if (page !== undefined && page !== '' && page !== null) {
    url += `&page=${page}`
  }
  if (size) {
    url += `&pageSize=${size}`
  }
  if (type) {
    url += `&type=${type}`
  }
  if (fields?.length) {
    url += `&fields=${fields.join(',')}`
  }

  return url
}

export const CREATE_USERS = 'admin/create'

export const UPDATE_USER = userId => `admin/${userId}`

export const DELETE_USER = userId => `admin/${userId}`

export const USERS_NOTIFICATION = `admin/notification`

export const USERS_APROVAL = (userId, action = null) => {
  let url = `admin/profile-request`
  if (userId) {
    url += `/${userId}`
  }
  if (action) {
    url += `?action=${action}`
  }

  return url
}

export const USERS_APROVALS = ({ page, pageSize }, status) => {
  let url = 'admin/profile-request?'
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (status) {
    url += `&status=${status}`
  }

  return url
}

export const RESET_PASSWORD = userId => `admin/reset-password${userId ? `/${userId}` : ''}`

export const CHANGE_PASSWORD = `admin/change-password`

export const CREATE_ASSIGN_STORY = lang => `story-assignment/add?lang=${lang}`

export const UPDATE_HOMEPAGE = homepage => {
  return `page/${homepage}`
}

export const UPDATE_PAGE = (sectionId, pinGroup, module = 'page') => {
  let url = module

  if (sectionId) {
    url += `/${sectionId}`
  }
  if (pinGroup) {
    url += `/${pinGroup}`
  } else {
    url += `/section`
  }

  return url
}

export const CREATE_PAGE_SECTION = (pageUuid, isGroupPin, module = 'page') => {
  let url = module
  if (pageUuid) {
    url += `/${pageUuid}`
  }
  if (isGroupPin) {
    url += `/pin-group`
  } else {
    url += `/section`
  }

  return url
}

export const DELETE_PAGE_SECTION = ({ pageUuid, isGroupPin, sectionId, groupId }, module = 'page') => {
  let url = module

  if (pageUuid) {
    url += `/${pageUuid}`
  }
  if (isGroupPin) {
    url += `/pin-group?`
  } else {
    url += `/section?`
  }

  if (sectionId) {
    url += `&sectionId=${sectionId}`
  }
  if (groupId) {
    url += `&groupId=${groupId}`
  }

  return url
}

// Agency stories
export const GET_AGENCY_STORIES = (lang, source, page, size, search) => {
  let url = `https://newsprod-api.republicworld.com/api/stories/vendor-clustered-stories?`

  if (lang) {
    url += `&lang=${lang}`
  }
  if (source) {
    url += `&source=${source}`
  }
  if (page) {
    url += `&page=${page}`
  }
  if (size) {
    url += `&per_page=${size}`
  }
  if (search) {
    url += `&story_title=${search}`
  }

  return url
}

export const GET_AGENCY_STORY = storyUuid =>
  `https://newsprod-api.republicworld.com/api/stories/all-stories${storyUuid ? `/${storyUuid}` : ''}`

// Image Bank
export const GET_IMAGE_BANK_LIST = (page = 0, size = 12, search = '', imageType) => {
  let url = `file/image/?`

  if (page !== undefined) {
    url += `page=${page}`
  }
  if (size !== undefined) {
    url += `&pageSize=${size}`
  }
  if (search) {
    url += `&search=${search}`
  }

  if (imageType) {
    url += `&imageType=${imageType}`
  }

  return url
}

export const UPDATE_IMAGE_DETAILS = id => `file/image/${id}`

export const CHECK_DELETE_IMAGE = id => `file/check-delete/${id}`

export const POST_FILE = `file/upload-document`

export const UPDATE_DOCUMENT_FILE = id => `file/document/${id}`

// File Bank
export const GET_FILE_BANK_LIST = (page = 0, size = 12, search = '', fileType) => {
  let url = `file/document/?`

  if (page !== undefined) {
    url += `page=${page}`
  }
  if (size !== undefined) {
    url += `&pageSize=${size}`
  }
  if (search) {
    url += `&search=${search}`
  }

  if (fileType) {
    url += `&fileType=${fileType}`
    url += `&type=${fileType}`
  }

  return url
}

export const UPDATE_FILE_DETAILS = id => `file/document/${id}`

export const CHECK_DELETE_FILE = id => `file/document/${id}`

// Poll manager
export const CREATE_POLL = `poll/add`

export const GET_POLLS = (lang, page, size, search = '') => {
  let url = `poll/get?`

  if (lang) {
    url += `&lang=${lang}`
  }
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (page !== undefined) {
    url += `&pageSize=${size}`
  }

  if (search) {
    url += `&search=${search}`
  }

  return url
}




//GET POLL BY ID
export const GET_POLL_BY_ID = pollId => {
  let url = `poll/get-by-id`

  if (pollId) {
    url += `/${pollId}`
  }

  return url
}

export const GET_PAGE_LIST = (page, size, pageType, level, searchKeyword) => {
  let url = 'page?'
  if (page !== undefined && size) {
    url += `&page=${page}&pageSize=${size}`
  }
  if (pageType) {
    url += `&pageType=${pageType}`
  }
  if (level) {
    url += `&level=${level}`
  }
  if (searchKeyword) {
    url += `&search=${searchKeyword}`
  }

  return url
}

export const CREATE_PAGE = 'page/add'


export const UPDATE_MAIN_PAGE = id => {
  let url = 'page'
  if (id !== undefined) {
    url += `/${id}`
  }

  return url
}

export const PUT_POLL_DETAILS = (lang, pollId) => {
  let url = `poll/update${pollId ? `/${pollId}` : ''}?`

  if (lang) {
    url += `&lang=${lang}`
  }

  return url
}

// Writing Story
export const GET_STORIES = (
  {
    categoryId,
    categoryIdL2,
    page,
    size,
    storyType,
    searchValue,
    startDate,
    endDate,
    action = STORY_ACTION.LIVE_STORIES.value,
    user,
    createdBy,
    sortedOrder
  } = undefined || {}
) => {
  let url = `story?`


  if (categoryId) {
    url += `&category_id=${categoryId}`
  }
  if (categoryIdL2) {
    url += `&subcategory_id=${categoryIdL2}`
  }
  if (user) {
    url += `&user_id=${user}`
  }
  if (createdBy) {
    url += `&createdBy=${createdBy}`
  }
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (size) {
    url += `&pageSize=${size}`
  }
  if (storyType && storyType !== 'ALL') {
    url += `&story_type=${storyType}`
  }

  if (searchValue) {
    url += `&search=${searchValue}`
  }

  if (startDate) {
    url += `&fromDate=${startDate}`
  }
  if (endDate) {
    url += `&toDate=${endDate}`
  }

  if (action) {
    url += `&action=${action}`
  }
  if (sortedOrder) {
    url += `&sortOrder=${sortedOrder}`

  }


  return url
}

//Comments

export const GET_COMMENTS = (storyUuid, page, size, search) => {
  let url = `story/comments${storyUuid ? `/${storyUuid}` : ''}?`
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (size) {
    url += `&pageSize=${size}`
  }
  if (search) {
    url += `&comment=${search}`
  }

  return url
}

export const UPDATE_COMMENTS = (commentId, endpoint) => {
  return `/comment${commentId ? `/${commentId}${endpoint ? `/${endpoint}` : ''}` : ''}`
}

// Categories APIs Endpoint
export const GET_CATEGORIES = ({
  id,
  parentId,
  status = BOOLEAN_STATUS.ACTIVE,
  level,
  page,
  size,
  searchValue,
  storyType
}) => {
  let url = `category${id ? `/${id}` : ``}?`

  if (level) {
    url += `&level=${level}`
  }

  if (parentId) {
    url += `&parentId=${parentId}`
  }

  if (page !== undefined && size) {
    url += `&page=${page}&pageSize=${size}`
  }

  if (searchValue) {
    url += `&search=${searchValue}`
  }

  if (status !== '' && status !== undefined) {
    url += `&enable=${status}`
  }

  if (storyType) {
    url += `&type=${storyType}`
  }

  return url
}

//TODO Refactor required
export const UPSERT_CATEGORY = id => {
  let url = `category/`

  if (id) {
    url += `${id}`
  } else {
    url += `add`
  }

  return url
}

// Story
export const UPSERT_ASSIGN_STORY = storyUuid => {
  let url = `story/assign`

  if (storyUuid) {
    url += `/${storyUuid}`
  }

  return url
}

export const UPSERT_DRAFT_STORY = (action, uuid, forceUpdate = false) => {
  let url = `story${uuid ? `/${uuid}` : '/add'}${forceUpdate ? `/force-update` : ``}?`

  if (action) {
    url += `&action=${action}`
  }

  return url
}

export const UPDATE_STORY_SOCIAL_SHARE = (uuid) => {
  let url = `story${uuid ? `/${uuid}` : ''}/share-story`

  return url
}

export const GET_STORY = storyId => {
  let url = `story`
  if (storyId) {
    url += `/${storyId}`
  }

  return url
}

export const UPDATE_OR_DELETE_STORY = storyId => {
  let url = `story`
  if (storyId) {
    url += `/${storyId}`
  }

  return url
}

export const GET_STORY_VIDEO = (search = '', page, size, hostingType) => {
  let url = `story/story-video?`

  if (hostingType) {
    url += `&hosting_type=${hostingType}`
  }
  if (search) {
    url += `&search=${search}`
  }
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (size) {
    url += `&pageSize=${size}`
  }

  return url
}

// Stickers
export const GET_STICKERS = (lang, page, size, isDeleted = 0, search) => {
  let url = `sticker?`

  if (search) {
    url += `&search=${search}`
  }
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (size !== undefined) {
    url += `&pageSize=${size}`
  }

  return url
}

export const UPSERT_STICKER = mode => {
  return `sticker/${mode}`
}

// Tag manager
export const GET_TAGS = (lang, tagId, type) => {
  let url = `tag?`

  if (lang) {
    url += `&lang=${lang}`
  }
  if (tagId !== undefined) {
    url += `&tagId=${tagId}`
  }
  if (type) {
    url += `&type=${type}`
  }

  return url
}

export const UPDATE_TAG_BY_ID = objectId => {
  return `tag/${objectId}`
}

export const CREATE_TAG = `tag/add`

// Prefix
export const GET_PREFIXES = ({ lang, page = 0, size = 10, search = '' } = undefined || {}) => {
  let url = `prefix/get?`
  if (lang) {
    url += `&lang=${lang}`
  }
  if (search) {
    url += `&search=${search}`
  }
  if (page != undefined) {
    url += `&page=${page}`
  }
  if (size) {
    url += `&pageSize=${size}`
  }

  return url
}

export const UPSERT_PREFIX = mode => {
  return `prefix/${mode}`
}

//Disclaimer
export const GET_DISCLAIMER = ({ category, page, pageSize, search, author } = undefined || {}) => {
  let url = `disclaimer?`

  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (pageSize !== undefined) {
    url += `&pageSize=${pageSize}`
  }

  if (search) {
    url += `&search=${search}`
  }

  if (category?.l1) {
    url += `&category_id=${category.l1}`
  }

  if (category?.l2) {
    url += `&subCategory_id=${category.l2}`
  }

  if (author) {
    url += `&author_id=${author}`
  }

  return url
}

export const UPSERT_DISCLAIMER = disclaimerID => {
  let url = `disclaimer`

  if (disclaimerID === undefined) {
    url += `/add`
  } else {
    url += `/${disclaimerID}`
  }

  return url
}

// Story
export const GET_BREAKING_NEWS = (breakingNewsType, page = 0, size = 10, searchText = undefined) => {
  let url = `breakingNews?`

  if (breakingNewsType) {
    url += `newstype=${breakingNewsType}`
  }

  if (page !== undefined) {
    url += `&page=${page}`
  }

  if (size) {
    url += `&pageSize=${size}`
  }

  if (searchText !== undefined && searchText !== '') {
    url += `&searchValue=${searchText}`
  }

  return url
}

export const CREATE_BREAKING_NEWS = `breakingNews`

export const UPDATE_BREAKING_NEWS = (pinnedStoryId = '') => `breakingNews/${pinnedStoryId}`

// Page manager
export const GET_UPDATE_PAGE_DETAILS = slug => {
  let url = `page`
  if (slug) {
    url += `/${slug}`
  }

  return url
}

export const UPDATE_FULL_PAGE = slug => {
  return `page/${slug}`
}


export const PUBLISH_PAGE = slug => {
  return `page/${slug}/update-live`
}

export const RESET_PAGE = slug => {
  return `page/${slug}/reset-temp`
}

// Trending Bar
export const UPSERT_TRENDING_BAR = (trendingbarId = '') => {
  let url = `trendingbar`

  if (trendingbarId) {
    return (url += `/${trendingbarId}`)
  }

  return url
}

export const GET_PLAYLIST = (page, size, searchValue) => {
  let url = `playlist?`

  if (page !== undefined && size) {
    url += `&page=${page}&pageSize=${size}`
  }

  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

export const UPSERT_PLAYLIST = playlistId => {
  let url = 'playlist'

  if (playlistId) {
    url += `/${playlistId}`
  } else {
    url += `/add`
  }

  return url
}

export const UPSERT_TAG = tagId => {
  let url = 'tag'

  if (tagId !== undefined) {
    url += `/${tagId}`
  }

  return url
}

// Notification
export const GET_NOTIFICATIONS = (searchValue, page, pageSize, action, startDate, endDate) => {
  let url = 'notification?'

  if (action) {
    url += `&action=${action}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (startDate) {
    url += `&fromDate=${startDate}`
  }
  if (endDate) {
    url += `&toDate=${endDate}`
  }

  return url
}

export const UPSERT_NOTIFICATION = notificationId => `notification${notificationId ? `/${notificationId}` : '/add'}?`

export const GET_TOPICS = (searchValue, page, pageSize) => {
  let url = 'notification-topic?'

  if (searchValue) {
    url += `&search=${searchValue}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }

  return url
}

// Quicks
export const GET_AND_UPDATE_QUICKS = `quick`

export const GET_SEO_SCORE = count => {
  let url = `https://keyword-extractor-api.p.rapidapi.com/text?`

  if (count) {
    url += `count=${count}`
  }

  return url
}

export const STATIC_PAGES = 'static-page'

export const GET_STATIC_PAGES = (searchValue, page, pageSize) => {
  let url = STATIC_PAGES
  if (page !== undefined && pageSize) {
    url += `?page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

export const UPSERT_STATIC_PAGE = pageID => {
  let url = STATIC_PAGES

  if (pageID !== undefined) {
    url += `/${pageID}`
  }

  return url
}


export const GET_REPORT = (startDate, endDate, categoryIds, authorId, quickRange) => {
  let url = 'article-report?'

  if (quickRange) {
    url += `&hours=${quickRange}`
  }

  if (startDate) {
    url += `&startDate=${startDate}`
  }

  if (endDate) {
    url += `&endDate=${endDate}`
  }

  if (categoryIds && categoryIds?.length) {
    url += `&categoryIds=${JSON.stringify(categoryIds)}`
  }

  if (authorId && authorId?.length) {
    url += `&authorIds=${JSON.stringify(authorId)}`
  }

  return url
}

export const GET_EXCEL_REPORT = (startDate, endDate, categoryIds, authorId, quickRange) => {
  let url = 'article-report/excel?'

  if (quickRange) {
    url += `&hours=${quickRange}`
  }

  if (startDate) {
    url += `&startDate=${startDate}`
  }

  if (endDate) {
    url += `&endDate=${endDate}`
  }

  if (categoryIds && categoryIds?.length) {
    url += `&categoryIds=${JSON.stringify(categoryIds)}`
  }

  if (authorId && authorId?.length) {
    url += `&authorIds=${JSON.stringify(authorId)}`
  }

  return url
}

export const STORY_LOGS = ({ completeSlug, id, page, size }) => {
  let url = '/story/logs?'

  if (completeSlug) {
    url += `&completeSlug=${completeSlug}`
  }

  if (page !== undefined) {
    url += `&page=${page}`
  }

  if (size) {
    url += `&pageSize=${size}`
  }

  if (id) {
    url += `&id=${id}`
  }

  return url
}

export const STORY_GENERATE_AI = 'story/generate-story'

export const VENDER_CATEGORY = 'story/vendor-categories'


export const DOMAIN = ({ page, pageSize }) => {
  let url = 'domain?'
  if (page != undefined) {
    url += `&page=${page}`
  }
  if (pageSize != undefined) {
    url += `&pageSize=${pageSize}`
  }

  return url
}

export const GET_DOMAIN = id => {
  let url = `domain`

  if (id) {
    url += `/${id}`
  }

  return url
}


export const UPSERT_DOMAIN = (step) => {
  let url = `domain/${step}`

  return url
}

export const APPLY_TEMPLATE = id => {
  let url = `template/${id}/apply-template`

  return url
}

export const TEMPLATE = ({ page, pageSize }, search = null) => {
  let url = 'template?'
  if (page != undefined) {
    url += `&page=${page}`
  }
  if (pageSize != undefined) {
    url += `&pageSize=${pageSize}`
  }

  if (search) {
    url += `&search=${search}`
  }

  return url
}

export const CREATE_TEMPLATE = 'template/add'


export const GET_TEMPLATE_DETAILS = slug => {
  let url = `template`

  if (slug) {
    url += `/${slug}`
  }

  return url
}

export const UPDATE_TEMPLATE = id => {
  let url = 'template'

  if (id !== undefined) {
    url += `/${id}`
  }

  return url
}

export const CHANGE_PAGE_TEMPALTE = id => {
  return `page/${id}/change-template`
}

export const COPY_TEMPALTE = id => {
  return `template/${id}/copy-template`
}

export const GET_OPERATION_LOG = ({ moduleName, page, size, searchDocId, logId, search, startDate, endDate, slug }) => {
  let url = `operation-log`
  if (moduleName) {
    url += `/${moduleName}/?`
  }

  if (page !== undefined) {
    url += `&page=${page}`
  }

  if (size) {
    url += `&pageSize=${size}`
  }

  if (searchDocId) {
    url += `&id=${searchDocId}`
  }

  if (logId) {
    url += `&logId=${logId}`
  }

  if (search) {
    url += `&search=${search}`
  }

  if (startDate) {
    url += `&startDate=${startDate}`
  }

  if (endDate) {
    url += `&endDate=${endDate}`
  }

  if (slug) {
    url += `&slug=${encodeURIComponent(slug)}`
  }

  return url
}

export const ROLLBACK_TO_HISTORY = (moduleName, logId) => {

  let url = `operation-log/revert/${moduleName}/${logId}`

  return url

}



export const REDIS_COMMAND = `redis/command`

export const CDN_PURGE_API = `redis/purge-cdn`


// ** Menu Manager
export const GET_MENUS = `menu`

export const GET_MENU = (id = '') => `menu/${id}`

export const UPDATE_MENU = (id = '') => `menu/${id}`

export const CREATE_MENU = `menu`

export const UPDATE_MENU_ORDER = `menu/update-order`

// ** Sponsor Manager
export const GET_SPONSORS = (page, size = 10, search = '') => {
  let url = `sponsored-list`

  if (page !== undefined) {
    url += `?page=${page}`
  }

  if (size !== undefined) {
    url += `&pageSize=${size}`
  }

  if (search) {
    url += `&search=${search}`
  }

  return url
}

// ** Sponsor CRUD
export const CREATE_SPONSOR = 'sponsored-list'

export const UPDATE_SPONSOR = (id = '') => `sponsored-list/${id}`

// ** Player Manager
export const CREATE_PLAYER = 'player'

export const UPDATE_PLAYER = (id = '') => `player/${id}`

export const GET_PLAYERS = (page, size = 10) => {

  let url = 'player?'

  if (page !== undefined && size) {
    url += `&page=${page}&pageSize=${size}`
  }

  return url
}

export const GET_PLAYER = (id = '') => `player/${id}`

export const DELETE_PLAYER = (id = '') => `player/${id}`



export const ADS_FILE = 'adsfile'

export const GET_ADS_FILE = (searchValue, page, pageSize) => {
  let url = ADS_FILE
  if (page !== undefined && pageSize) {
    url += `?page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

export const UPSERT_ADS_FILE = pageID => {
  let url = ADS_FILE

  if (pageID) {
    url += `/${pageID}`
  }

  return url
}

export const GET_VIDEO_BANK_LIST = (page = 0, size = 12, search = '') => {
  let url = `video/?`

  if (page !== undefined) {
    url += `page=${page}`
  }
  if (size !== undefined) {
    url += `&pageSize=${size}`
  }
  if (search) {
    url += `&search=${search}`
  }

  return url
}

export const UPDATE_VIDEO_DETAILS = id => `video/${id}`

// ** HELP CENTER CRUD
export const GET_HELP_CENTER_QnAs = (searchValue, page, pageSize) => {
  let url = 'help-center?'
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}


export const GET_ERRORS = (searchValue, device, httpCode, fromDate, toDate, page, pageSize) => {
  let url = 'ui-error?'
  if (device) {
    url += `&device=${device}`
  }
  if (httpCode) {
    url += `&err_code=${httpCode}`
  }
  if (fromDate) {
    url += `&fromDate=${fromDate}`
  }
  if (toDate) {
    url += `&toDate=${toDate}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

export const DOWNLOAD_ERRORS_CVS = (searchValue, device, httpCode, fromDate, toDate, page, pageSize) => {
  let url = 'ui-error/download-csv?'
  if (device) {
    url += `&device=${device}`
  }
  if (httpCode) {
    url += `&err_code=${httpCode}`
  }
  if (fromDate) {
    url += `&fromDate=${fromDate}`
  }
  if (toDate) {
    url += `&toDate=${toDate}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

// Redirect Url Manager
export const GET_REDIRECT_URLS = (searchValue, page, pageSize) => {
  let url = 'redirect-url?'
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

// CREATE REDIRECT URL
export const CREATE_REDIRECT_URL = 'redirect-url/add'

export const UPDATE_REDIRECT_URL = (id = '') => `redirect-url/update/${id}`

export const DELETE_REDIRECT_URL = (id = '') => `redirect-url/${id}`


export const CREATE_HELP_CENTER_QnA = 'help-center/add'


export const UPDATE_HELP_CENTER_QnA = (id = '') => `help-center/${id}`

export const DELETE_HELP_CENTER_QnA = (id = '') => `help-center/${id}`

export const GET_SEO_FOOTER = (sourceId, page, pageSize) => {
  let url = 'seo-footer?'
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }

  if (sourceId) {
    url += `&sourceId=${sourceId}`
  }

  return url
}


export const CREATE_SEO_FOOTER = 'seo-footer'

export const UPDATE_SEO_FOOTER = (id = '') => `seo-footer/${id}`

export const GET_STORY_SEO_PLAGIARISM_SCORE = (id, recheck = false) => {
  let url = `story/${id}/plagiarism`

  if (recheck) {
    url += `?recheck=true`
  }

  return url
}

export const GET_RELATED_KEYWORD = (id, keyword, country, recheck = false) => {
  let url = `story/${id}/keyword`

  if (recheck) {
    url += `?recheck=true`
  }
  if (keyword) {
    url += `&keyword=${keyword}`
  }
  if (country) {
    url += `&country=${country}`
  }

  return url
}

export const GET_GA_REPORT = (page, size, startDate, endDate) => {
  let url = `report/ga-views?`
  if (page !== undefined && page !== '') {
    url += `page=${page}`
  }
  if (size) {
    url += `&pageSize=${size}`
  }
  if (startDate) {
    url += `&fromDate=${startDate}`
  }
  if (endDate) {
    url += `&toDate=${endDate}`
  }

  return url;
}

export const GET_CAREERS = (id = '', page, pageSize, searchValue) => {
  let url = 'career'

  if (id) {
    url += `/${id}`
  }
  if (page !== undefined && pageSize) {
    url += `?page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}

export const CREATE_CAREER = `career/add`

export const UPDATE_CAREER = (id = '') => `career/${id}`

export const DELETE_CAREER = (id = '') => `career/${id}`

export const GET_APPLICANT_LIST = (id = '', page, pageSize, searchValue) => {
  let url = 'applicants/list'
  if (searchValue) {
    url += `/search?q=${searchValue}`
  }
  url += '?'
  if (id) {
    url += `&designation=${id}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }

  return url
}

export const GET_CAREER_LOGS = (page, pageSize) => {
  let url = 'career/logs/all'

  if (page !== undefined || pageSize !== undefined) {
    url += '?'
    if (page !== undefined) {
      url += `page=${page}`
    }
    if (pageSize !== undefined) {
      url += `${page !== undefined ? '&' : ''}pageSize=${pageSize}`
    }
  }

  return url
}

export const UPDATE_APPLICANT = (id) => {
  let url = `career/applicants/${id}`

  return url
}

export const GENERATE_AI_SUMMARY = 'https://r-ai.republicworld.com/ai/generate-summary'

export const EXPORT_APPLICANTS = (jodId, ids) => {
  let url = `/applicants/export?`

  if (jodId) {
    url += `&post_applied_for=${jodId}`
  }

  if (ids) {
    url += `&ids=${ids}`
  }

  return url
}

export const GET_DEPARTMENT_LIST = (id = '', page, pageSize, searchValue) => {
  let url = 'career/department/list?'
  if (id) {
    url += `&departmentId=${id}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }
  if (searchValue) {
    url += `&search=${searchValue}`
  }

  return url
}


export const GET_DEPARTMENT_DASHBOARD_LIST = (id = '', page, pageSize, searchValue) => {
  let url = 'career/department/dashboard-list'
  if (searchValue) {
    url += `?q=${searchValue}`
  }

  // url += '?'
  if (id) {
    url += `&departmentId=${id}`
  }
  if (page !== undefined && pageSize) {
    url += `&page=${page}&pageSize=${pageSize}`
  }

  return url
}


export const UPDATE_DEPARTMENT = (id) => {
  let url = `career/department/${id}`

  return url
}

export const CREATE_DEPARTMENT = `career/department/add`

export const DELETE_DEPARTMENT = (id = '') => `career/department/${id}`

// Blacklist
export const GET_BLACKLIST = (page = 0, pageSize = 5, search = '') => {
  let url = 'career/blacklist/list?'
  if (page !== undefined) {
    url += `page=${page}`
  }
  if (pageSize !== undefined) {
    url += `&pageSize=${pageSize}`
  }
  if (search) {
    url += `&q=${search}`
  }

  return url
}

export const CREATE_BLACKLIST = 'career/blacklist/add'

export const DELETE_BLACKLIST = (id = '') => `career/blacklist/${id}`

// Career Logs Search and Filter
export const SEARCH_CAREER_LOGS = (search) => {
  let url = 'career/logs/search?'
  if (search) {
    url += `q=${search}`
  }

  return url
}

export const FILTER_CAREER_LOGS = (moduleType, action, dateFrom, dateTo) => {
  let url = 'career/logs/filter?'
  if (moduleType) {
    url += `moduleType=${moduleType}`
  }
  if (action) {
    url += `${moduleType ? '&' : ''}action=${action}`
  }
  if (dateFrom) {
    url += `${(moduleType || action) ? '&' : ''}dateFrom=${dateFrom}`
  }
  if (dateTo) {
    url += `${(moduleType || action || dateFrom) ? '&' : ''}dateTo=${dateTo}`
  }
  
  return url
}

export const GET_NOTIFIED_RESUME_LIST = (page, pageSize, search) => {
  let url = 'career/applicants/get-resume?'
   if (search) {
    url += `q=${search}`
  }
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (pageSize !== undefined) {
    url += `&pageSize=${pageSize}`
  }
  
  
  return url
}

export const SEARCH_CAREERS = (search) => {
  let url = 'career/search?'
  if (search) {
    url += `q=${search}`
  }

  return url
}

export const GET_SUBSCRIPTION_LIST = (search, page, pageSize) => {
  let url = 'career/subscription/list?'
  if (search) {
    url += `q=${search}`
  }
  if (page !== undefined) {
    url += `&page=${page}`
  }
  if (pageSize !== undefined) {
    url += `&pageSize=${pageSize}`
  }
  
  return url
}

// Sync Permissions Endpoints
export const SYNC_ALL_PERMISSIONS = 'admin/sync-permissions'

export const SYNC_PERMISSIONS_BY_ROLE = role => `admin/sync-permissions/${role}`
