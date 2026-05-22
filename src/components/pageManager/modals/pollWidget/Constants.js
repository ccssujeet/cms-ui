import { SAVE_MODE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'
import { commonFieldConfig } from '../../Constants'

export const getFormFields = (mode = SAVE_MODE.UPDATE, translation) => {
  const formFieldTranslation = translation?.formField

  return {
    ...commonFieldConfig(mode, formFieldTranslation),
    moreUrl: {
      visibility: true,
      display: formFieldTranslation?.redirectUrl,
      name: 'moreUrl',
      rules: { required: false }
    },
    poll: {
      display: formFieldTranslation?.selectPoll,
      name: 'pollId',
      rules: { required: false }
    },
    widgetType: {
      display: formFieldTranslation?.widgetType,
      name: 'widgetType',
      rules: { required: 'Please select widget type' },
      disabled: true,
      visibility: false,
      options: Object.values(WIDGET_TYPE)
    },
  }
}
