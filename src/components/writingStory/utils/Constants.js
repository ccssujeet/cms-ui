import { USER_ROLE } from 'src/utils/Constants'

export const newsTypeStyle = {
  display: 'flex',
  justifyContent: 'end',
  alignItems: 'center'
}

export const storyLockUnlockStyle = {
  display: 'flex',
  justifyContent: 'start',
  alignItems: 'center'
}

export const STORY_WRITING_PAGE = {
  FIRST: {
    index: 0,
    key: 'STEP1'
  },
  SECOND: {
    index: 1,
    key: 'STEP2'
  },
  THRID: {
    index: 2,
    key: 'STEP3'
  }
}

export const allowedRolesForUpdatePublishedDatetime = [USER_ROLE.ADMIN.key]

export const allowedRolesForBackDateSelection = [USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key]

export const allowedRolesForContentType = [USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key]

export const allowedRolesForNextStory = [USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key, USER_ROLE.WRITER.key, USER_ROLE.EDITOR.key, USER_ROLE.SEO.key]

export const TAG_SEPARATORS = [',', 'Enter']

export const MUST_WATCH_TYPE = {
  VIDEO_STORY: 'VIDEO_STORY',
  YOUTUBE_EMBED: 'EMBED'
}

export const MUST_WATCH_VIDEO = {
  VIDIO_STORY: {
    display: 'Video Story',
    value: MUST_WATCH_TYPE.VIDEO_STORY
  },
  YOUTUBE_EMBED: {
    display: 'Youtube Embed',
    value: MUST_WATCH_TYPE.YOUTUBE_EMBED
  }
}