import { useForm } from 'react-hook-form'
import { generateLiveTvJson, getFormFields } from './Constants'
import { useEffect, useRef, useState } from 'react'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { REPUBLIC_LOGO_PATH, SAVE_MODE, WIDGET_TYPE } from 'src/utils/Constants'
import { CREATE_PAGE_SECTION, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { MAIN_STREAMS_COUNT } from 'src/components/common/republicLayouts/liveTv/constants'
import { useAuth } from 'src/hooks/useAuth'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const useLiveTvWidgetModal = props => {
  // ** Props
  const { open, mode, handleClose, liveTvDetails, pageDetails, getPageDetails } = props

  // ** Custom hooks
  const { role } = useAuth()?.user
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  const translation = {
    [WIDGET_TYPE.LIVE_TV.type]: commonEntitiesTranslation?.liveTv,
    [WIDGET_TYPE.LIVE_TV_STREAM.type]: commonEntitiesTranslation?.liveTvStream
  }

  const selectedWidgetTranslation = translation?.[liveTvDetails?.widgetType?.type]

  // ** States
  const [scrollToEnd, setScrollToEnd] = useState(false)
  const [mediaModalType, setMediaModalType] = useState()
  const [pickedMedia, setPickedMedia] = useState({ video: {} })

  const [selectedVideoField, setSelectedVideoField] = useState({
    name: '',
    index: ''
  })
  const liveTvListEndRef = useRef(null)

  const [formFields, setFormFields] = useState(getFormFields(mode, [], selectedWidgetTranslation))

  // ** Variables
  const defaultValues = {
    title: '',
    subTitle: '',
    moreUrl: '',
    ...formFields?.liveTvInfo?.reduce((finalValue, currentValue, index) => {
      return {
        ...finalValue,
        ...{
          [currentValue.name + index]: '',
          ...currentValue.fields.reduce((_, currentFieldvalue) => {
            finalValue[currentFieldvalue.name + index] = ''

            return finalValue
          }, {})
        }
      }
    }, [])
  }

  // ** Methods
  const scrollToBottom = () => {
    liveTvListEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const updateLiveTvFormFields = (value, liveTvInfoIndex, fieldIndex) => {
    if (fieldIndex === undefined) {
      // Update image
      formFields.liveTvInfo[liveTvInfoIndex] = {
        ...formFields.liveTvInfo[liveTvInfoIndex],
        value: value
      }
      setFormFields({ ...formFields })
    } else {
      // Update Fields
      formFields.liveTvInfo[liveTvInfoIndex].fields[fieldIndex] = {
        ...formFields.liveTvInfo[liveTvInfoIndex].fields[fieldIndex],
        value: value
      }
      setFormFields({ ...formFields })
    }
  }

  const addLiveTvStreamHandler = index => {
    if (!formFields?.liveTvInfo) {
      return
    }
    const addedLiveTv = [...formFields?.liveTvInfo]
    addedLiveTv?.push(
      generateLiveTvJson({
        index: index,
        imageSrc: REPUBLIC_LOGO_PATH,
        title: ``,
        description: '',
        descVisibility: true,
        url: '',
        player: '',
        urlVisibility: true,
        userRole: role,
        pageDetails: pageDetails,
        translation: selectedWidgetTranslation,
        liveTvDetails: liveTvDetails
      })
    )
    setFormFields(prevValue => ({
      ...prevValue,
      liveTvInfo: addedLiveTv
    }))
    setScrollToEnd(!scrollToEnd)
  }

  const removeLiveTvStreamHandler = removedLiveTvInfo => {
    setFormFields({
      ...formFields,
      liveTvInfo: formFields.liveTvInfo.filter(eachItem => eachItem.id !== removedLiveTvInfo.id)
    })
  }

  const generateRequestBody = formData => {
    const generateLiveTvInfoRequest = () => {
      return formFields.liveTvInfo.reduce((finalValue, currentValue, index) => {
        finalValue.push({
          videoId: formData[currentValue.name + index]?.id ?? currentValue?.value?.id,
          image: formData[currentValue.name + index]?.image ?? currentValue?.value?.image,
          source_url: currentValue?.value?.source_url,
          ...currentValue.fields.reduce((finalFieldValue, currentFieldvalue) => {
            finalFieldValue[currentFieldvalue.name] = currentFieldvalue.value

            return finalFieldValue
          }, {})
        })

        return finalValue
      }, [])
    }


    const getId = () => {
      if (liveTvDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: liveTvDetails?.parentWidgetId, groupId: liveTvDetails?._id ?? liveTvDetails?.id }
      } else {
        return { sectionId: liveTvDetails?._id ?? liveTvDetails?.id }
      }
    }


    return {
      ...getId(),

      [formFields?.title?.name]: formData[formFields?.title?.name],
      [formFields?.subTitle?.name]: formData[formFields?.subTitle?.name],
      [formFields?.moreUrl?.name]: formData[formFields?.moreUrl?.name],

      liveTVInfo: generateLiveTvInfoRequest(),

      // Common fields
      ...commonFieldConfigRequestGenerator(formFields,formData),
      [formFields?.widgetType?.name]: liveTvDetails?.widgetType?.type
    }
  }

  const performUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleClose()
        getPageDetails()
      }
    }

    putApiCall(UPDATE_PAGE(pageDetails?._id, liveTvDetails?.parentWidgetType?.endpointKey, 'template'), generateRequestBody(formData), responseHandler)
  }

  const performCreate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleClose()
        getPageDetails()
      }
    }
    postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, liveTvDetails?.updatePinGroup, 'template'), generateRequestBody(formData), responseHandler)
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performCreate(formData)
    }
  }

  const videoUploadHandler = () => {
    setMediaModalType(false)
    setValue(selectedVideoField.name, pickedMedia?.video)
    updateLiveTvFormFields(pickedMedia?.video, selectedVideoField.index)
  }

  const setInitialValues = details => {
    setValue(formFields.title.name, details?.title)
    setValue(formFields.subTitle.name, details?.subTitle)
    setValue(formFields.moreUrl.name, details?.moreUrl)

    if (details?.liveTVInfo) {

      // Update process
      const liveTvInfo = details?.liveTVInfo?.map((eachInfo, index) => {
        return generateLiveTvJson({
          index: index,
          id: eachInfo?.videoId,
          imageSrc: eachInfo?.image,
          sourceUrl: eachInfo?.source_url,
          title: eachInfo?.videoTitle,
          description: eachInfo?.videoDescription,
          descVisibility: true,
          url: eachInfo?.videoUrl,
          player: eachInfo?.player,
          urlVisibility: true,
          userRole: role,
          pageDetails: pageDetails,
          translation: selectedWidgetTranslation,
          liveTvDetails: liveTvDetails
        })
      })

      liveTvInfo?.forEach((eachinfo, index) => {
        setValue(`${eachinfo.name}${index}`, details?.['liveTVInfo']?.[index].image)
        eachinfo.fields.forEach(eachFieldInfo => {
          setValue(`${eachFieldInfo.name}${index}`, details?.['liveTVInfo']?.[index]?.[eachFieldInfo.name])
        })
      }, {})

      setFormFields(getFormFields(mode, liveTvInfo, selectedWidgetTranslation))
    } else {

      // Create process
      const liveTvInfo = Array.from(Array(3)).map((_, index) => {
        return generateLiveTvJson({
          index: index,
          id: '',
          imageSrc: REPUBLIC_LOGO_PATH,
          title: '',
          description: '',
          descVisibility: true,
          url: '',
          player: '',
          urlVisibility: true,
          userRole: role,
          pageDetails: pageDetails,
          translation: selectedWidgetTranslation,
          liveTvDetails: liveTvDetails
        })
      })

      liveTvInfo?.forEach((eachinfo, index) => {
        setValue(`${eachinfo.name}${index}`, details?.['liveTVInfo']?.[index].image)
        eachinfo.fields.forEach(eachFieldInfo => {
          setValue(`${eachFieldInfo.name}${index}`, details?.['liveTVInfo']?.[index]?.[eachFieldInfo.name])
        })
      }, {})
      setFormFields(getFormFields(mode, liveTvInfo, selectedWidgetTranslation))
    }
    if (liveTvDetails) {

      setValue(formFields?.widgetType?.name, liveTvDetails?.widgetType?.type)
      commonFieldSetValues(formFields,liveTvDetails,setValue)
    }
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues
  })

  useEffect(() => {
    if (open && liveTvDetails) {
      setInitialValues(liveTvDetails)
    }
  }, [open])

  useEffect(() => {
    scrollToBottom()
  }, [scrollToEnd])

  return {
    formFields,

    control,
    handleSubmit,
    errors,
    onSubmit,

    pickedMedia,
    setPickedMedia,

    mediaModalType,
    setMediaModalType,

    setSelectedVideoField,

    addLiveTvStreamHandler,
    removeLiveTvStreamHandler,

    liveTvListEndRef,

    videoUploadHandler,
    updateLiveTvFormFields,

    translation
  }
}

export default useLiveTvWidgetModal
