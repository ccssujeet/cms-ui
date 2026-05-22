import { SAVE_MODE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'
import { commonFieldConfig } from '../../Constants'

export const generatePinEmbedJson = ({ embed }) => {
  return {
    id: uuid(),
    fields: [
      {
        value: embed,
        visibility: true,
        display: '<html></html>',
        key: 'embedded_code',
        name: `embed`,
        rules: { required: 'Embed html is required' },
        textFieldProps: {
          multiline: true,
          rows: 10
        }
      }
    ]
  }
}

export const getFormFields = (mode, pinEmbedInfo = [], translation) => {
  const formFieldsTranslation = translation?.formField

  return {
    ...commonFieldConfig(mode,formFieldsTranslation),
    pinEmbedInfo: pinEmbedInfo
  }
}
