import { CONTENT_TYPE, SAVE_MODE, USER_ROLE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'
import { commonFieldConfig } from '../../Constants'

const allowedUsersToUpdateSectionInfo = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key]

export const getFormFields = (mode = SAVE_MODE.UPDATE, userRole, translation) => {
  const formFieldTranslation = translation?.formField

  return {
    ...commonFieldConfig(mode,formFieldTranslation),
    categories: {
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
        },
        categoryL5: {
          required: false,
          visibility: false
        },
        categoryL6: {
          required: false,
          visibility: false
        }
      }
    },
    moreUrl: {
      visibility: true,
      display: formFieldTranslation?.redirectUrl,
      name: 'moreUrl',
      rules: { required: false },
      disabled: false
    },
    maxStories: {
      display: formFieldTranslation?.maxStories,
      name: 'maxStories',
      rules: { required: false },
      visibility: allowedUsersToUpdateSectionInfo.includes(userRole),
      disabled: !allowedUsersToUpdateSectionInfo.includes(userRole)
    },
    contentType: {
      display: formFieldTranslation?.contentType,
      name: 'contentType',
      rules: { required: 'Please select content type' },
      disabled: mode === SAVE_MODE.UPDATE,
      visibility: mode === SAVE_MODE.CREATE,
      options: Object.values(CONTENT_TYPE)
    }
  }
}
