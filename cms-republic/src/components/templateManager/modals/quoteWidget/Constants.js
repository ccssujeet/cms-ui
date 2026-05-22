import { SAVE_MODE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'
import { commonFieldConfig } from '../../Constants'

export const generateQuoteJson = ({ quote, author, location, url, translation }) => {
  const formFieldTranslation = translation?.formField

  return {
    id: uuid(),
    fields: [
      {
        value: quote,
        visibility: true,
        display: formFieldTranslation?.quote?.quote,
        key: 'comment',
        name: `quote`,
        rules: {
          required: 'Quote is required',
          maxLength: {
            value: 200,
            message: 'Quote cannot have more than 200 characters'
          }
        },
        textFieldProps: {
          multiline: true,
          rows: 5
        }
      },
      {
        value: author,
        visibility: true,
        display: formFieldTranslation?.quote?.author,
        key: 'comment_by',
        name: `author`,
        rules: {
          required: 'Author name is required',
          maxLength: {
            value: 30,
            message: 'Author name cannot have more than 30 characters'
          }
        },
        textFieldProps: {}
      },
      {
        value: location,
        visibility: true,
        display: formFieldTranslation?.quote?.place,
        key: 'location',
        name: `location`,
        rules: {
          required: 'Place/location name is required',
          maxLength: {
            value: 50,
            message: 'Place/Location cannot have more than 50 characters'
          }
        },
        textFieldProps: {}
      },
      {
        value: url,
        visibility: true,
        display: formFieldTranslation?.quote?.redirectUrl,
        key: 'url',
        name: `url`,
        rules: {
          required: false
        },
        textFieldProps: {}
      }
    ]
  }
}

export const getFormFields = (mode, quotesInfo = [], translation) => {
  const formFieldTranslation = translation?.formField

  return {
    ...commonFieldConfig(mode,formFieldTranslation),
    quotesInfo: quotesInfo
  }
}
