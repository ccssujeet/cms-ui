import { CONTENT_TYPE, SAVE_MODE, STORY_TYPE, USER_ROLE, WIDGET_TYPE } from 'src/utils/Constants'
import { commonFieldConfig } from '../../Constants'

const allowedUsersToUpdateSectionInfo = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key, USER_ROLE.EDITOR.key]
const allowedUsersForMaxStories = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key]

export const getFormFields = (mode = SAVE_MODE.UPDATE, widgetType, userRole, translation) => {
  const formFieldTranslation = translation?.[widgetType?.type]?.formField

  return {
    ...commonFieldConfig(mode, formFieldTranslation),
    categories: {
      visibility: widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET,
      config: {
        categoryL1: {
          required: false,
          visibility: true
        },
        categoryL2: {
          required: false,
          visibility: true
        },
        categoryL3: {
          required: false,
          visibility: true
        },
        categoryL4: {
          required: false,
          visibility: true
        }
      }
    },

    moreUrl: {
      visibility: widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET || widgetType === WIDGET_TYPE.PIN_GROUP,
      display: formFieldTranslation?.redirectUrl,
      name: 'moreUrl',
      rules: { required: false },
      disabled: ![...allowedUsersToUpdateSectionInfo, USER_ROLE.EDITOR.key].includes(userRole)
    },

    tags: {
      visibility: widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET,
      display: formFieldTranslation?.tags,
      name: 'tags',
      rules: { required: false },
      disabled: false
    },

    maxStories: {
      display: formFieldTranslation?.maxStories,
      name: 'maxStories',
      rules: { required: false },
      visibility: allowedUsersForMaxStories.includes(userRole) && (widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET),
      disabled: !allowedUsersForMaxStories.includes(userRole)
    },

    imageTitle: {
      visibility: false,
      display: formFieldTranslation?.image?.title,
      name: 'imageTitle',
      rules: { required: 'Image title is required' },
      disabled: false
    },

    imageSubTitle: {
      visibility: false,
      display: formFieldTranslation?.image?.subTitle,
      name: 'imageSubTitle',
      rules: { required: 'Image sub title is required' },
      disabled: false
    },

    imageNavigateTo: {
      visibility: false,
      display: formFieldTranslation?.image?.redirectUrl,
      name: 'imageNavigateTo',
      rules: { required: 'Navigate to is required' },
      disabled: false
    },
    commonTemplate: {
      visibility: true
    },

    contentType: {
      display: formFieldTranslation?.contentType,
      name: 'contentType',
      rules: { required: 'Please select content type' },
      disabled: !allowedUsersToUpdateSectionInfo.includes(userRole) && mode === SAVE_MODE.UPDATE,
      visibility: allowedUsersToUpdateSectionInfo.includes(userRole) && (widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET),
      options: Object.values(CONTENT_TYPE)
    },

    storyType: {
      display: formFieldTranslation?.storyType,
      name: 'storyType',
      rules: { required: 'Please select story type' },
      disabled: !allowedUsersToUpdateSectionInfo.includes(userRole) && mode === SAVE_MODE.UPDATE,
      visibility: allowedUsersToUpdateSectionInfo.includes(userRole) && (widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET),
      options: Object.values(STORY_TYPE)
    },

    recencyStoryType: {
      display: formFieldTranslation?.recencyStoryType,
      name: 'recencyType',
      rules: { required: false },
      disabled: false,
      visibility: (widgetType === WIDGET_TYPE.PIN_STORIES || widgetType === WIDGET_TYPE.PIN_WIDGET),
      options: Object.values(STORY_TYPE)
    },

    position: {
      display: formFieldTranslation?.position,
      name: 'position',
      rules: { required: true },
      visibility: allowedUsersToUpdateSectionInfo.includes(userRole) && widgetType === WIDGET_TYPE.PIN_STORIES,
      disabled: !allowedUsersToUpdateSectionInfo.includes(userRole)
    },
    loadMore: {
      display: formFieldTranslation?.loadMore,
      name: 'loadMore',
      rules: { required: false },
      visibility: true,
      disabled: !allowedUsersToUpdateSectionInfo.includes(userRole)
    },
    isBigBreaking: {
      display: formFieldTranslation?.isBigBreaking || "Big Breaking News",
      name: 'isBigBreaking',
      rules: { required: false },
      visibility: true,
      disabled: !allowedUsersToUpdateSectionInfo.includes(userRole)
    }
  }
}
