import { generateAspectRatioImageURL } from 'src/utils'

export const getFormFields = (type, allowTypeChange) => {

  return {
    platform: {
      name: 'platform',
      display: 'Platform',
      rules: { required: 'Platform is required' },
      disabled: false,
      visibility: true
    },
    type: {
      name: 'type',
      rules: { required: true },
      display: 'Type',
      disabled: allowTypeChange ?? false,
      visibility: true
    },
    title: {
      name: 'title',
      display: 'Title',
      rules: { required: 'Title is required',maxLength:{
        value:40,
        message: `Charactor doesn't exceed limit of 40`
      }},
      disabled: false,
      visibility: true
    },
    description: {
      name: 'description',
      display: 'Description',
      rules: { required: 'Description is required' },
      disabled: false,
      visibility: type === NOTIFICATION_TYPE.NORMAL
    },
    image: {
      name: 'image',
      display: 'Image',
      rules: { required: false },
      disabled: false,
      visibility: true
    },
    url: {
      name: 'url',
      display: 'Enter URL',
      rules: { required: 'URL is required' },
      disabled: false,
      visibility: true
    },
    topic: {
      name: 'topic',
      rules: { required: 'This field is required' },
      display: 'Topic',
      disabled: false,
      visibility: true
    },
    state: {
      name: 'state',
      rules: { required: 'This field is required' },
      disabled: false,
      visibility: false
    },
    city: {
      name: 'city',
      rules: { required: 'This field is required' },
      disabled: false,
      visibility: false
    },
    schedule: {
      name: 'scheduleOn',
      display: 'Schedule Notification',
      rules: { required: false },
      disabled: false,
      visibility: true
    },
    active: {
      name: 'active',
      rules: { required: false },
      display: 'Status',
      disabled: false,
      visibility: true
    },
    poll: {
      name: 'pollId',
      rules: { required: 'Poll is required' },
      display: 'Select poll',
      disabled: false,
      visibility: type === NOTIFICATION_TYPE.POLL
    },

  }
}

export const NOTIFICATION_STATUS = {
  DRAFT: { key: 0, display: 'Draft', color: 'secondary', action: 'draft', editable: true },
  SENT: { key: 1, display: 'Sent', color: 'success', action: 'sent', editable: false },
  SCHEDULE: { key: 2, display: 'Schedule', color: 'info', action: 'schedule', editable: true }
}

export const getImageUrl = image => {
  if (image) {
    if (typeof image === 'object') {
      return generateAspectRatioImageURL(image)
    }

    return image
  }

  return ''
}

export const PLATFORM = {
  WEB: { key: 'web', display: 'Web' },
  ISO: { key: 'ios', display: 'IOS' },
  ANDROID: { key: 'android', display: 'Android' },
  TVAPP: { key: 'tvapp', display: 'Tv-App' }
}

export const NOTIFICATION_TYPE = {
  NORMAL: 'NORMAL',
  POLL: 'POLL'
}

export const notificationTypeProperties = {
  [NOTIFICATION_TYPE.NORMAL]: {
    key: NOTIFICATION_TYPE.NORMAL,
    display: 'Normal'
  },
  [NOTIFICATION_TYPE.POLL]: {
    key: NOTIFICATION_TYPE.POLL,
    display: 'Poll'
  },
}
