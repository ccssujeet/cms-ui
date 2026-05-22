import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
import { PATH } from 'src/router/Path'
import { CREATE_POLL, GET_POLL_BY_ID, PUT_POLL_DETAILS } from 'src/services/http/EndPoints'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { getTextFromHtml } from 'src/utils'
import { SAVE_MODE, SOCIAL_POST_PLATFORMS } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'

const useCreateUpdatePoll = props => {
  // ** Props
  const { mode } = props

  const router = useRouter()
  const { pollId } = router.query

  // ** Variables
  const defaultColor = '#A20010'
  const defaultTextColor = '#FFFFFF'

  const optionsInitialValue = [
    {
      id: uuid(),
      title: ''
    },
    {
      id: uuid(),
      title: ''
    }
  ]

  // ** Custom hooks
  const language = useAuth()?.user?.domain
  const pollTranslation = useTranslation(MODULE.pollManagement)

  // ** States
  const [loading, setLoading] = useState(false)
  const [pollData, setPollData] = useState()
  const [optionCount, setOptionCount] = useState(pollData?.options?.length ?? 2)
  const [options, setOptions] = useState(optionsInitialValue)
  const [socialPostPlatforms, setSocialPostPlatforms] = useState(SOCIAL_POST_PLATFORMS)
  const [color, setColor] = useState(defaultColor)
  const [textColor, setTextColor] = useState(defaultTextColor)

  const [editorDescription, setEditorDescription] = useState(pollData?.question ?? '')
  const [categories, setCategories] = useState()
  const [categoryObject, setCategoryObject] = useState()
  const [mediaModalType, setMediaModalType] = useState()
  const [pickedMedia, setPickedMedia] = useState({ image: {} })

  // ** Variables
  const formValues = {
    categoryL1: pollData?.categoryId?.[0]?.categoryId ?? [],
    title: pollData?.title ?? '',
    question: pollData?.question ?? '',
    description: pollData?.description ?? '',
    slug: pollData?.slug ?? '',
    hashtag: pollData?.hashtag ?? '',
    startDate: pollData?.startTime ? new Date(pollData?.startTime) : new Date(),
    endDate: pollData?.endTime ? new Date(pollData?.endTime) : '',
    isvisible: pollData?.isvisible ?? false,
    is_result_visible: pollData?.is_result_visible ?? false,
    ispublish: pollData?.ispublish ?? true,
    colorCode: pollData?.color_code ?? defaultColor,
    textColor: pollData?.text_color ?? defaultTextColor
  }

  const optionsValue = options.reduce((formOptions, option, index) => {
    formOptions[`option${index}`] = option.title

    return formOptions
  }, {})

  const defaultValues = { ...formValues, ...optionsValue }

  const goBack = () => {
    router.replace(PATH.POLL_LIST)
  }

  const resetValues = () => {
    reset()
    setPickedMedia({
      image: {}
    })
    setOptionCount(2)
    setOptions(optionsInitialValue)
    setSocialPostPlatforms(SOCIAL_POST_PLATFORMS)
    setLoading(false)
  }

  const handleMediaModalClose = () => {
    setMediaModalType(undefined)
    setPickedMedia({ image: {} })
  }

  const handleMediaUpload = (media) => {
    setMediaModalType(undefined)
    setValue('image', media)
    clearErrors('image')
  }


  const addOption = () => {
    if (optionCount < 3) {
      setOptionCount(prevValue => prevValue + 1)
      options.push({ id: uuid(), title: '' })
      setOptions(options)
    }
  }

  const removeOption = removeIndex => {
    setOptionCount(prevValue => prevValue - 1)
    setOptions(prevValue => prevValue.filter((_, index) => index !== removeIndex))
  }

  const onPollOptionChange = (key, value, updateIndex) => {
    const updatedOption = { ...options[updateIndex], [key]: value }
    const updatedOptions = options.map((eachOption, index) => (index === updateIndex ? updatedOption : eachOption))
    setOptions(updatedOptions)
  }

  const getRequestBody = formData => {
    const requestBody = {
      lang: language,
      categoryId: { categoryId: categories?.l1 },
      title: formData.title ?? '',
      slug: formData.slug,
      question: formData.question ?? editorDescription,
      description: formData.description,
      hashtag: formData.hashtag,
      options: options,
      socialPostPlatform: socialPostPlatforms.reduce((platforms, eachPlatform) => {
        if (eachPlatform.checked) {
          delete eachPlatform.checked
          platforms.push(eachPlatform)
        }

        return platforms
      }, []),
      startTime: formData.startDate,
      endTime: formData.endDate,
      updatedAt: new Date(),
      isvisible: formData.isvisible,
      is_result_visible: formData.is_result_visible,
      ispublish: formData.ispublish,
      type: 1,
      color_code: formData.colorCode,
      text_color: formData.textColor,
      images: pickedMedia?.image
    }

    return requestBody
  }

  const createPoll = formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        toast.success('Success', {
          position: 'top-center'
        })
        goBack()
        resetValues()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    postApiCall(CREATE_POLL, { ...getRequestBody(formData), createdAt: new Date() }, responseHandler)
  }

  const updatePoll = formData => {
    setLoading(true)

    const pollId = pollData._id

    const requestBody = {
      pollId: pollId,
      ...getRequestBody(formData)
    }

    const responseHandler = {
      onResponseSuccess(response) {
        toast.success(response?.message ?? 'Updated', {
          position: 'top-center'
        })
        goBack()
      },
      onResponseFailed() {
        resetValues()
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
        resetValues()
      }
    }

    putApiCall(PUT_POLL_DETAILS(language, pollId), requestBody, responseHandler)
  }

  const handleSavePollDetails = formData => {
    if (mode === SAVE_MODE.CREATE) {
      createPoll(formData)
    } else if (mode === SAVE_MODE.UPDATE) {
      updatePoll(formData)
    }
  }

  const setInitialvalues = pollDetails => {
    setOptionCount(pollDetails?.options?.length)
    setOptions(
      pollDetails?.options?.reduce((finalOptions, option) => {
        delete option?._id
        finalOptions.push(option)

        return finalOptions
      }, [])
    )

    // Setting form fields value
    setValue('categoryL1', pollDetails?.categoryId?.[0]?.categoryId ?? null)
    setValue('title', pollDetails?.title ?? '')
    setValue('question', getTextFromHtml(pollDetails?.question) ?? '')

    setValue('description', pollDetails?.description ?? '')
    setValue('slug', pollDetails?.slug ?? '')
    setValue('hashtag', pollDetails?.hashtag ?? '')
    setValue('startDate', pollDetails?.startTime ? new Date(pollDetails?.startTime) : new Date())
    setValue('endDate', pollDetails?.endTime ? new Date(pollDetails?.endTime) : '')
    setValue('isvisible', pollDetails?.isvisible ?? false)
    setValue('is_result_visible', pollDetails?.is_result_visible ?? false)
    setValue('ispublish', pollDetails?.ispublish ?? true)
    setValue('colorCode', pollDetails?.color_code ?? defaultColor)
    setValue('textColor', pollDetails?.text_color ?? defaultTextColor)

    setValue('image', pollDetails?.images)

    setPickedMedia({ image: pollDetails?.images })
    pollDetails?.options.forEach((eachItem, index) => {
      setValue(`option${index}`, eachItem.title)
    })
    options.reduce((formOptions, option, index) => {
      formOptions[`option${index}`] = option.title

      return formOptions
    }, {})
  }

  // get poll by id
  const getPollById = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setPollData(response?.data?.data)
        setInitialvalues(response?.data?.data)
        setCategories({ l1: response?.data?.data?.categoryId?.[0]?.categoryId })
      }
    }

    getApiCall(GET_POLL_BY_ID(pollId), responseHandler)
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    getValues,
    clearErrors
  } = useForm({ defaultValues })

  // Hooks
  useEffect(() => {
    if (categoryObject?.l1) {
      setValue('colorCode', categoryObject?.l1?.color_code)
    }
  }, [categoryObject])

  useEffect(() => {
    if (pollId) {
      getPollById()
    }
  }, [pollId])


  return {
    control,
    errors,
    handleSubmit,
    resetValues,
    setValue,
    getValues,
    setEditorDescription,

    pickedMedia,
    setPickedMedia,
    mediaModalType,
    setMediaModalType,
    handleMediaModalClose,
    handleMediaUpload,

    handleSavePollDetails,
    color,
    setColor,

    textColor,
    setTextColor,

    optionCount,
    options,

    addOption,
    removeOption,

    onPollOptionChange,

    loading,

    socialPostPlatforms,
    setSocialPostPlatforms,

    categories,
    setCategories,
    setCategoryObject,

    pollTranslation
  }
}

export default useCreateUpdatePoll
