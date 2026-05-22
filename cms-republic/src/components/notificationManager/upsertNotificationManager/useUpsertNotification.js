import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { GET_POLLS, GET_TOPICS, UPSERT_NOTIFICATION } from 'src/services/http/EndPoints'

import { NOTIFICATION_STATUS, NOTIFICATION_TYPE, PLATFORM, getFormFields } from './Constants'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { IMAGE_ASPECT_RATIO, SAVE_MODE } from 'src/utils/Constants'
import { generateAspectRatioImageURL } from 'src/utils'
import { useAxios } from 'src/hooks/useAxios'

const useUpsertNotifications = props => {
  // ** Props
  const { mode, notificationDetails, handleModalClose, getNotifications, onSucccess, allowTypeChange } = props

  // ** States
  const [loading, setLoading] = useState(false)
  const [topics, setTopics] = useState()
  const [_, setCategories] = useState()
  const [mediaModalType, setMediaModalType] = useState()
  const [pickedMedia, setPickedMedia] = useState({ image: null })
  const [UpsertNotificationResponse, setUpsertNotificationResponse] = useState()
  const [__, setSelectedCategories] = useState()
  const [formFields, setFormFields] = useState(getFormFields(NOTIFICATION_TYPE.NORMAL, allowTypeChange))

  const [selectedStateAndCity, setSelectedStateAndCity] = useState({
    state: notificationDetails?.state ?? '',
    city: notificationDetails?.city ?? ''
  })

  // ** Custom hooks
  const notificationTranslation = useTranslation(MODULE.notification)
  const { response: polls } = useAxios(GET_POLLS())

  // ** Variables
  const defaultValues = {
    [formFields.type.name]: NOTIFICATION_TYPE.NORMAL,
    [formFields.platform.name]: Object.values(PLATFORM).map(eachItem => eachItem.key),
    [formFields.title.name]: '',
    [formFields.description.name]: '',
    [formFields.url.name]: '',
    [formFields.topic.name]: [],
    [formFields.schedule.name]: '',
    [formFields.active.name]: true
  }

  // ** Methods
  const handleMediaModalClose = () => {
    setMediaModalType(undefined)
  }

  const handleImageUpload = event => {
    //Once upload is done, close the modal
    handleMediaModalClose()
  }

  const getTopics = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setTopics(response?.data)
        setLoading(false)
        if (notificationDetails && mode === SAVE_MODE.UPDATE) {
          setInitialValues()
        }
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    getApiCall(GET_TOPICS(), responseHandler)
  }

  const generateRequestBody = formData => {
    const getStatus = () => {
      if (formData?.[formFields?.active?.name]) {
        if (formData?.[formFields?.schedule?.name]) {
          return NOTIFICATION_STATUS?.SCHEDULE?.key
        }

        return NOTIFICATION_STATUS?.SENT?.key
      }

      return NOTIFICATION_STATUS?.DRAFT?.key // Draft
    }

    const reqBody = {
      ...formData,
      image: pickedMedia?.image?.versions?.[IMAGE_ASPECT_RATIO['16_9'].key]?.filePath ?? '',
      status: getStatus()
    }

    if (watch(formFields.type.name) === NOTIFICATION_TYPE.NORMAL) {
      delete reqBody[formFields.poll.name]
    }
    if (watch(formFields.type.name) === NOTIFICATION_TYPE.POLL) {
      delete reqBody[formFields.description.name]
    }

    return reqBody
  }

  const performSendNotification = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleCloseAndResetStates()
        if (getNotifications) {
          getNotifications()
        }
        if (onSucccess) {
          onSucccess()
        }
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    postApiCall(UPSERT_NOTIFICATION(), generateRequestBody(formData), responseHandler)
  }

  const performUpdateNotification = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleCloseAndResetStates()
        if (getNotifications) {
          getNotifications()
        }
        if (onSucccess) {
          onSucccess()
        }
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    putApiCall(UPSERT_NOTIFICATION(notificationDetails?._id), generateRequestBody(formData), responseHandler)
  }

  const onSubmit = formData => {
    setLoading(true)

    if (mode === SAVE_MODE.CREATE) {
      performSendNotification(formData)
    } else {
      performUpdateNotification(formData)
    }
  }

  // TODO Do not remove this
  const setInitialValues = () => {

    setValue(formFields.type.name, notificationDetails?.type ?? NOTIFICATION_TYPE.NORMAL)
    setValue(formFields.platform.name, notificationDetails?.platform)

    setValue(
      formFields.schedule.name,
      notificationDetails?.[formFields.schedule.name] ? new Date(notificationDetails?.[formFields.schedule.name]) : ''
    )
    setPickedMedia({ image: generateAspectRatioImageURL(notificationDetails?.image) ?? null })
    setValue(formFields.title.name, notificationDetails?.title)
    setValue(formFields.description.name, notificationDetails?.description)
    setValue(formFields.image.name, generateAspectRatioImageURL(notificationDetails?.image))
    setValue(formFields.url.name, notificationDetails?.url)
    setValue(formFields.topic.name, notificationDetails?.topic)
  }

  const setDefaultValues = () => {
    if (notificationDetails) {
      setValue(formFields.title.name, notificationDetails?.title)
      setValue(formFields.description.name, notificationDetails?.description)
    }
  }

  const handleCloseAndResetStates = () => {
    setLoading(false)
    reset(defaultValues)
    setMediaModalType()
    setPickedMedia({ image: null })
    handleModalClose()
  }

  // ** Hooks
  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
    reset,
    setValue
  } = useForm({ defaultValues, mode:'onChange' })

  useEffect(() => {
    if (!topics && mode) {
      getTopics()
    } else if (notificationDetails && mode === SAVE_MODE.UPDATE) {
      setInitialValues()
    }
    setDefaultValues()
  }, [mode, notificationDetails])

  return {
    loading,

    control,
    errors,
    handleSubmit,
    watch,
    reset,
    onSubmit,
    setValue,

    formFields,
    setFormFields,

    polls,

    setCategories,

    handleCloseAndResetStates,

    selectedStateAndCity,
    setSelectedStateAndCity,

    mediaModalType,

    setMediaModalType,

    handleMediaModalClose,

    pickedMedia,
    setPickedMedia,

    setSelectedCategories,
    handleImageUpload,

    handleModalClose,

    UpsertNotificationResponse,
    setUpsertNotificationResponse,

    notificationTranslation,
    topics
  }
}

export default useUpsertNotifications
