import { ContentState, EditorState, convertFromHTML } from 'draft-js'
import { STORY_TYPE } from 'src/utils/Constants'

// // Unused method, help us to convert  editor state to raw format
// function convertFromRawToEditorFormat(value) {
//   if (value) {
//     return EditorState.createWithContent(convertFromRaw(JSON.parse(value)))
//   }

//   return ''
// }

export const convertFromHtmlToEditorFormat = value => {
  if (!value) return
  const blocksFromHTML = convertFromHTML(value)

  return EditorState.createWithContent(
    ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap)
  )
}

export const CATEGORY_WISE_STORY_TYPE = {
  // The keys of this object are treated as slug - DO NOT CHANGE IT.
  'web-stories': {
    disabled: true,
    value: STORY_TYPE.WEB_STORY.value,
    type: STORY_TYPE.WEB_STORY
  },
  'the-debate': {
    disabled: true,
    value: STORY_TYPE.DEBATE.value,
    type: STORY_TYPE.DEBATE
  },
  shorts: {
    disabled: true,
    value: STORY_TYPE.SHORT.value,
    type: STORY_TYPE.SHORT
  },
  shows: {
    disabled: true,
    value: STORY_TYPE.SHOW.value,
    type: STORY_TYPE.SHOW
  },
  videos: {
    disabled: true,
    value: STORY_TYPE.VIDEO.value,
    type: STORY_TYPE.VIDEO
  },
  gallery: {
    disabled: true,
    value: STORY_TYPE.GALLERY.value,
    type: STORY_TYPE.GALLERY
  },
  'shorts-news': {
    disabled: true,
    value: STORY_TYPE.SHORT.value,
    type: STORY_TYPE.SHORT
  }
}

export const STORY_WISE_CATEGORY = {
  [STORY_TYPE.REGULAR.value]: {
    value: 'GENERAL'
  },
  [STORY_TYPE.LIVE_BLOG.value]: {
    value: 'GENERAL'
  },
  [STORY_TYPE.DEEP_FOCUS.value]: {
    value: 'GENERAL'
  },
  [STORY_TYPE.OPINION.value]: {
    value: 'GENERAL'
  },
  [STORY_TYPE.GALLERY.value]: {
    value: STORY_TYPE.GALLERY.value
  },
  [STORY_TYPE.VIDEO.value]: {
    value: 'GENERAL'
  },
  [STORY_TYPE.SHORT.value]: {
    value: STORY_TYPE.SHORT.value
  },
  [STORY_TYPE.DEBATE.value]: {
    value: STORY_TYPE.DEBATE.value
  },
  [STORY_TYPE.SHOW.value]: {
    value: STORY_TYPE.SHOW.value
  },
  [STORY_TYPE.WEB_STORY.value]: {
    value: STORY_TYPE.WEB_STORY.value
  }
}
