import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { getFormFields } from './Constants'
import { SAVE_MODE } from 'src/utils/Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CREATE_PAGE_SECTION, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const useAdsWidgetUpdate = props => {
  // ** Props
  const { open, mode, handleClose, adsDetails, pageDetails, getPageDetails } = props

  const translation = useTranslation(MODULE.commonEntities)?.pinAds



  const [formFields, setFormFields] = useState(getFormFields(mode, translation))


  const values = {
    [formFields.title.name]: adsDetails?.title ?? '',
    [formFields.subTitle.name]: adsDetails?.subTitle ?? '',
    [formFields.moreUrl.name]: adsDetails?.moreUrl ?? '',
    [formFields.sectionName.name]: adsDetails?.name ?? '',
    [formFields.template.name]: adsDetails?.template ?? '',
    [formFields.templateType.name]: adsDetails?.templateType ?? '',
    [formFields.mTemplateType.name]: adsDetails?.mTemplateType ?? '',    
    [formFields.dGrid.name]: adsDetails?.dGrid ?? '',
    [formFields.mGrid.name]: adsDetails?.mGrid ?? '',
    [formFields?.dDataCol?.name]: adsDetails?.dDataCol ?? '',
    [formFields?.mDataCol?.name]: adsDetails?.mDataCol ?? '',
    [formFields.widgetType.name]: adsDetails?.widgetType?.type,

    //widget info
    [formFields.webAds?.id?.name]: adsDetails?.webAds?.id,
    [formFields.webAds?.size?.name]: adsDetails?.webAds?.size,
    [formFields.webAds?.slot?.name]: adsDetails?.webAds?.slot,

    [formFields.appAds?.id?.name]: adsDetails?.appAds?.id,
    [formFields.appAds?.size?.name]: adsDetails?.appAds?.size,
    [formFields.appAds?.slot?.name]: adsDetails?.appAds?.slot,


    [formFields.mAds?.id?.name]: adsDetails?.mAds?.id,
    [formFields.mAds?.size?.name]: adsDetails?.mAds?.size,
    [formFields.mAds?.slot?.name]: adsDetails?.mAds?.slot,


    [formFields.ampAds?.id?.name]: adsDetails?.ampAds?.id,
    [formFields.ampAds?.size?.name]: adsDetails?.ampAds?.size,
    [formFields.ampAds?.slot?.name]: adsDetails?.ampAds?.slot


    // [formFields.poll.name]: adsInfo?.pinPoll?._id ?? null
  }

  const resetFormFieldsCloseModal = () => {
    reset()
    handleClose()
  }

  const setInitialValues = details => {
    //API object

    setValue(formFields.title.name, details?.title)
    setValue(formFields.subTitle.name, details?.subTitle)

    if (details) {
      setValue(formFields?.widgetType?.name, details?.widgetType?.type)


      // setValue(formFields?.template?.name, details?.template)
      // setValue(formFields?.templateType?.name, details?.templateType)
      // setValue(formFields?.mTemplateType?.name, details?.mTemplateType)
      // setValue(formFields?.dGrid?.name, details?.dGrid)
      // setValue(formFields?.mGrid?.name, details?.mGrid)
      // setValue(formFields?.dDataCol?.name, details?.dDataCol)
      // setValue(formFields?.mDataCol?.name, details?.mDataCol) 
       // setValue(formFields?.sectionName?.name, details?.name)

      commonFieldSetValues(formFields,details,setValue)


      // web  field

      setValue(formFields?.webAds?.id?.name, details?.webAds?.webAdId)
      setValue(formFields?.webAds?.size?.name, details?.webAds?.webAdSize)
      setValue(formFields?.webAds?.slot?.name, details?.webAds?.webAdSlot)
      setValue(formFields?.webAds?.refresh?.name, details?.webAds?.webAdRefresh)
      

     
      // mobile  field

      setValue(formFields?.mAds?.id?.name, details?.mAds?.mAdId)
      setValue(formFields?.mAds?.size?.name, details?.mAds?.mAdSize)
      setValue(formFields?.mAds?.slot?.name, details?.mAds?.mAdSlot)
      setValue(formFields?.mAds?.refresh?.name, details?.mAds?.mAdRefresh)

      //-- Aps field

      setValue(formFields?.appAds?.id?.name, details?.appAds?.appAdId)
      setValue(formFields?.appAds?.size?.name, details?.appAds?.appAdSize)
      setValue(formFields?.appAds?.slot?.name, details?.appAds?.appAdSlot)
      setValue(formFields?.appAds?.refresh?.name, details?.appAds?.appAdRefresh)




      setValue(formFields?.ampAds?.id?.name, details?.ampAds?.ampAdId)
      setValue(formFields?.ampAds?.size?.name, details?.ampAds?.ampAdSize)
      setValue(formFields?.ampAds?.slot?.name, details?.ampAds?.ampAdSlot)
      setValue(formFields?.ampAds?.refresh?.name, details?.ampAds?.ampAdRefresh)



      // -- Vdo field
      setValue(formFields?.vdoId?.name, details?.vdoId)
    }
  }

  const generateRequestBody = formData => {
    const getId = () => {
      if (adsDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: adsDetails?.parentWidgetId, groupId: adsDetails?._id ?? pinEmbedDetails?.id }
      } else {
        return { sectionId: adsDetails?._id ?? adsDetails?.id }
      }
    }

    return {
      ...getId(),
      [formFields?.title?.name]: formData[formFields?.title?.name],


      // // Common fields
      // [formFields?.sectionName?.name]: formData[formFields?.sectionName?.name],
      // [formFields?.template?.name]: formData[formFields?.template?.name],
      // [formFields?.templateType?.name]: formData[formFields?.templateType?.name],
      // [formFields?.mTemplateType?.name]: formData[formFields?.mTemplateType?.name],
      // [formFields?.dGrid?.name]: formData[formFields?.dGrid?.name],
      // [formFields?.mGrid?.name]: formData[formFields?.mGrid?.name],
      // [formFields?.dDataCol?.name]: formData[formFields?.dDataCol?.name],
      // [formFields?.mDataCol?.name]: formData[formFields?.mDataCol?.name],


      ...commonFieldConfigRequestGenerator(formFields,formData),
      [formFields?.widgetType?.name]: adsDetails?.widgetType?.type,
      webAds: {
        [formFields?.webAds?.slot?.name]: formData[formFields?.webAds?.slot?.name],
        [formFields?.webAds?.size?.name]: formData[formFields?.webAds?.size?.name],
        [formFields?.webAds?.id?.name]: formData[formFields?.webAds?.id?.name],
        [formFields?.webAds?.refresh?.name]: formData[formFields?.webAds?.refresh?.name]
      },
      mAds: {
        [formFields?.mAds?.slot?.name]: formData[formFields?.mAds?.slot?.name],
        [formFields?.mAds?.size?.name]: formData[formFields?.mAds?.size?.name],
        [formFields?.mAds?.id?.name]: formData[formFields?.mAds?.id?.name],
        [formFields?.mAds?.refresh?.name]: formData[formFields?.mAds?.refresh?.name]
        
      },
      appAds: {
        [formFields?.appAds?.slot?.name]: formData[formFields?.appAds?.slot?.name],
        [formFields?.appAds?.size?.name]: formData[formFields?.appAds?.size?.name],
        [formFields?.appAds?.id?.name]: formData[formFields?.appAds?.id?.name],
        [formFields?.appAds?.refresh?.name]: formData[formFields?.appAds?.refresh?.name]
      },
      ampAds: {
        [formFields?.ampAds?.slot?.name]: formData[formFields?.ampAds?.slot?.name],
        [formFields?.ampAds?.size?.name]: formData[formFields?.ampAds?.size?.name],
        [formFields?.ampAds?.id?.name]: formData[formFields?.ampAds?.id?.name],
        [formFields?.ampAds?.refresh?.name]: formData[formFields?.ampAds?.refresh?.name]

      },
      [formFields?.vdoId?.name]: formData[formFields?.vdoId?.name]
    }
  }

  const performUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetFormFieldsCloseModal()
        getPageDetails()
      }
    }

    putApiCall(
      UPDATE_PAGE(pageDetails?._id, adsDetails?.parentWidgetType?.endpointKey, 'template'),
      generateRequestBody(formData),
      responseHandler
    )
  }

  const performCreate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetFormFieldsCloseModal()
        getPageDetails()
      }
    }
    postApiCall(
      CREATE_PAGE_SECTION(pageDetails?._id, adsDetails?.updatePinGroup, 'template'),
      generateRequestBody(formData),
      responseHandler
    )
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performCreate(formData)
    }
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm({ values })

  useEffect(() => {
    if (open && adsDetails) {
      setInitialValues(adsDetails)
    }
  }, [open])

  return {
    formFields,
    control,
    handleSubmit,
    onSubmit,

    errors,

    resetFormFieldsCloseModal,

    translation
  }
}

export default useAdsWidgetUpdate
