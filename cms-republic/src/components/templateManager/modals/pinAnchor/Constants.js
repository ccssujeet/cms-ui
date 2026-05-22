import { SAVE_MODE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'
import { commonFieldConfig } from '../../Constants'

export const getFormFields = (mode = SAVE_MODE.UPDATE, translations) => {
  return {
    ...commonFieldConfig(mode,translations),
    categories: {
      config: {
        categoryL1: {
          required: 'Catergory is required',
          visibility: false
        },
        categoryL2: {
          required: false,
          visibility: false
        },
        categoryL3: {
          required: false,
          visibility: false
        },
        categoryL4: {
          required: false,
          visibility: false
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
      display: translations?.redirectUrl,
      name: 'moreUrl',
      rules: {
        required: false

        // pattern: {
        //   value: REGEX_HELPER.url,
        //   message: 'Enter a valid url'
        // }
      },
      disabled: false
    },
    maxStories: {
      display: translations?.maxAnchors,
      name: 'maxStories',
      rules: { required: false },
      disabled: mode === SAVE_MODE.UPDATE,
      visibility: mode === SAVE_MODE.CREATE
    },
  }
}
