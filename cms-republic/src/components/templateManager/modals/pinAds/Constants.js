import {
  SAVE_MODE,
  WIDGET_TEMPLATE_TYPE,
  WIDGET_TEMPLATE_TYPE_FORM,
  WIDGET_TEMPLATE_TYPE_GRID,
  WIDGET_TYPE
} from 'src/utils/Constants'
import { commonFieldConfig } from '../../Constants'
import { Refresh } from '@mui/icons-material'

export const getFormFields = (mode = SAVE_MODE.UPDATE, translation) => {
  const formFieldTranslation = translation?.formField

  return {
    ...commonFieldConfig(mode, formFieldTranslation),
    widgetType: {
      visibility: true,
      disabled: true,
      display: formFieldTranslation?.widgetType,
      name: 'widgetType',
      rules: { required: 'Please select widget type' },
      options: Object.values(WIDGET_TYPE)
    },
    vdoId: {
      visibility: true,
      disabled: false,
      display: 'vdoId',
      name: 'vdoId',
      rules: { required: false }
    },
    webAds: {
      slot: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.webAds?.slot,
        name: 'webAdSlot',
        rules: { required: false }
      },
      size: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.webAds?.size,
        name: 'webAdSize',
        rules: { required: false }
      },
      id: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.webAds?.id,
        name: 'webAdId',
        rules: { required: false }
      },
      refresh: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.webAds?.refresh,
        name: 'webAdRefresh',
        rules: { required: false }
      }
    },
    mAds: {
      slot: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.mAds?.slot,
        name: 'mAdSlot',
        rules: { required: false }
      },
      size: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.mAds?.size,
        name: 'mAdSize',
        rules: { required: false }
      },
      id: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.mAds?.id,
        name: 'mAdId',
        rules: { required: false }
      },
      refresh: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.mAds?.refresh,
        name: 'mAdRefresh',
        rules: { required: false }
      }
    },
    appAds: {
      slot: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.appAds?.slot,
        name: 'appAdSlot',
        rules: { required: false }
      },
      size: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.appAds?.size,
        name: 'appAdSize',
        rules: { required: false }
      },
      id: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.appAds?.id,
        name: 'appAdId',
        rules: { required: false }
      },
      refresh: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.appAds?.refresh,
        name: 'appAdRefresh',
        rules: { required: false }
      }
    },
    ampAds: {
      slot: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.ampAds?.slot,
        name: 'ampAdSlot',
        rules: { required: false }
      },
      size: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.ampAds?.size,
        name: 'ampAdSize',
        rules: { required: false }
      },
      id: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.ampAds?.id,
        name: 'ampAdId',
        rules: { required: false }
      },
      refresh: {
        visibility: true,
        disabled: false,
        display: formFieldTranslation?.ampAds?.refresh,
        name: 'ampAdRefresh',
        rules: { required: false }
      }
    }
  }
}
