import { SAVE_MODE, USER_ROLE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'
import { commonFieldConfig } from '../../Constants'

const allowedUsers = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key]
const allowedPagesSlug = ['homepage', 'live-tv']

export const generateLiveTvJson = ({
  index,
  id,
  imageSrc,
  sourceUrl,
  title,
  description,
  url,
  player,
  descVisibility,
  urlVisibility,
  userRole,
  pageDetails,
  translation,
  liveTvDetails
}) => {
  const disabledFirstColumn =
    index < 1 &&
    allowedPagesSlug.includes(pageDetails?.slug) &&
    !allowedUsers.includes(userRole) &&
    !liveTvDetails?.widgetType?.multiple

  const formFieldTranslation = translation?.formField

  return {
    id: uuid(),
    visibility: true,
    disabled: disabledFirstColumn,
    value: { id: id, image: imageSrc, source_url: sourceUrl },
    display: formFieldTranslation?.video?.image,
    name: `video`,
    rules: { required: 'Video Image is required' },
    requestKey: 'image',
    fields: [
      {
        value: title,
        visibility: true,
        disabled: disabledFirstColumn,
        display: formFieldTranslation?.video?.title,
        name: `videoTitle`,
        rules: {
          required: 'Video title is required',
          maxLength: {
            value: 13,
            message: 'Video title cannot have more than 13 characters'
          }
        },
        textFieldProps: {}
      },
      {
        value: description,
        visibility: descVisibility,
        disabled: disabledFirstColumn,
        display: formFieldTranslation?.video?.description,
        name: `videoDescription`,
        rules: {
          required: 'Video description is required',
          maxLength: {
            value: 90,
            message: 'Video description cannot have more than 90 characters'
          }
        },
        textFieldProps: {
          multiline: true,
          rows: 2
        }
      },
      {
        value: url,
        visibility: urlVisibility,
        disabled: disabledFirstColumn,
        display: formFieldTranslation?.video?.redirectUrl,
        name: `videoUrl`,
        rules: {
          required: false,
          maxLength: {
            value: 500,
            message: 'Video Url cannot have more than 500 characters'
          }
        },
        textFieldProps: {}
      },
      {
        value: player,
        visibility: true,
        disabled: disabledFirstColumn,
        display: formFieldTranslation?.video?.player,
        name: `player`,
        rules: {
          required: false,
        },
        textFieldProps: {}
      },
    ]
  }
}

export const getFormFields = (mode = SAVE_MODE.UPDATE, liveTvInfo = [], translation) => {
  const formFieldTranslation = translation?.formField

  return {
    ...commonFieldConfig(mode, formFieldTranslation),
    liveTvInfo: liveTvInfo
  }
}

