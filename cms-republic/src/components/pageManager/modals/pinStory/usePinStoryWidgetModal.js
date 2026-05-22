import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { CREATE_PAGE_SECTION, GET_TAGS, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { getFormFields } from './Constants'
import { SAVE_MODE, WIDGET_TYPE } from 'src/utils/Constants'
import { isNonEmptyArray } from 'src/utils'
import { swap } from 'react-grid-dnd'
import { useAuth } from 'src/hooks/useAuth'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

export const usePinStoryWidgetModal = props => {
  // ** Props
  const { open, mode, handleClose, pinStoryDetails, pageDetails, getPageDetails } = props

  // ** Custom Hooks
  const { role } = useAuth()?.user
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  const translation = {
    [WIDGET_TYPE.PIN_STORIES.type]: commonEntitiesTranslation?.pinStories,
    [WIDGET_TYPE.PIN_GROUP.type]: commonEntitiesTranslation?.pinGroup,
    [WIDGET_TYPE.PIN_WIDGET.type]: commonEntitiesTranslation?.pinWidget
  }

  // ** States
  const [loading, setLoading] = useState()
  const [selectedCategories, setSelectedCategories] = useState()
  const [pinStoryModalVisibility, setPinStoryModalVisibility] = useState(false)
  const [filteredStories, setFilteredStories] = useState({ selected: [], unselected: [] })
  const [mediaModalType, setMediaModalType] = useState()
  const [pickedMedia, setPickedMedia] = useState({ image: {} })

  const [formFields, setFormFields] = useState(getFormFields(mode, pinStoryDetails?.widgetType, role, translation))
  const [tags, setTags] = useState()

  // ** Variables
  const defaultValues = {
    [formFields?.title?.name]: '',
    [formFields?.subTitle?.name]: '',
    [formFields?.maxStories?.name]: '',
    [formFields?.moreUrl?.name]: '',
    categoryL1: '',
    categoryL2: '',
    categoryL3: '',
    categoryL4: '',

    [formFields?.imageTitle?.name]: '',
    [formFields?.imageSubTitle?.name]: '',
    [formFields?.imageNavigateTo?.name]: '',
    [formFields?.tags?.name]: [],
    bannerImg: '',

    // Common fields
    [formFields?.template?.name]: '',
    [formFields?.sectionName?.name]: '',
    [formFields?.storyType?.name]: '',
    [formFields?.recencyStoryType?.name]: null,

    [formFields?.contentType?.name]: '',
    [formFields?.widgetType?.name]: pinStoryDetails?.widgetType?.type,
    [formFields?.loadMore?.name]: false,
    [formFields?.isBigBreaking?.name]: false,
    [formFields?.headerLogo?.name]: null // Add headerLogo to defaultValues
  }

  // ** Methods
  const handlePinStoriesModalOpen = () => {
    setPinStoryModalVisibility(true)
  }

  const handlePinStoriesModalUpload = newPinnedStories => {
    handlePinStoriesModalClose()
    const updatedSelectedStories = [...filteredStories?.selected, ...newPinnedStories]

    setFilteredStories({
      selected: updatedSelectedStories
    })
    if (watch(formFields?.maxStories?.name) < updatedSelectedStories?.length) {
      setValue(formFields?.maxStories?.name, updatedSelectedStories?.length)
    }
  }

  const removePinnedStoriesHandler = id => {
    const filteredPinnedStories = filteredStories?.selected?.filter(story => (story?._id ?? story?.id) !== id)

    setFilteredStories({
      selected: filteredPinnedStories
    })
  }

  const setInitialValues = details => {
    setFilteredStories({
      selected: pinStoryDetails?.pinStories ?? []
    })
    setFormFields(getFormFields(mode, pinStoryDetails?.widgetType, role, translation))

    setValue('categoryL1', details?.selectedCategories?.l1 ?? '')
    setValue('categoryL2', details?.selectedCategories?.l2 ?? '')
    setValue('categoryL3', details?.selectedCategories?.l3 ?? '')
    setValue('categoryL4', details?.selectedCategories?.l4 ?? '')

    setValue(formFields?.title?.name, details?.title)
    setValue(formFields?.subTitle?.name, details?.subTitle)
    setValue(formFields?.maxStories?.name, details?.maxStories)
    setValue(formFields?.moreUrl?.name, details?.moreUrl)
    setValue(formFields?.tags?.name, pinStoryDetails?.tags)

    // Image
    setValue(formFields?.imageTitle?.name, details?.banner?.title)
    setValue(formFields?.imageSubTitle?.name, details?.banner?.subTitle)
    setValue(formFields?.imageNavigateTo?.name, details?.banner?.url)
    setValue('bannerImg', details?.banner?.bannerImg)

    setPickedMedia({
      image: {
        filePath: details?.banner?.bannerImg
      }
    })

    // Set headerLogo if available in pinStoryDetails
    if (pinStoryDetails?.headerLogo) {
      setValue(formFields.headerLogo.name, pinStoryDetails.headerLogo); // Set the entire headerLogo object
    }

    // Common fields
    commonFieldSetValues(formFields, pinStoryDetails, setValue)

    setValue(formFields?.position?.name, pinStoryDetails?.position)
    setValue(formFields?.contentType?.name, pinStoryDetails?.contentType)
    setValue(formFields?.storyType?.name, pinStoryDetails?.storyType)
    setValue(formFields?.recencyStoryType?.name, pinStoryDetails?.recencyType || null)

    setValue(formFields?.widgetType?.name, pinStoryDetails?.widgetType?.type) //We have modified this property
    setValue(formFields?.loadMore?.name, pinStoryDetails?.loadMore)
    setValue(formFields?.isBigBreaking?.name, pinStoryDetails?.isBigBreaking)
  }

  const handlePinStoriesModalClose = () => {
    setPinStoryModalVisibility(false)
  }

  const handleWidgetModalClose = () => {
    setFilteredStories(undefined)
    setPickedMedia({ image: {} })
    reset(defaultValues)
    handleClose()
  }

  function dragAndDropHandler(sourceId, sourceIndex, targetIndex) {
    if (filteredStories && (sourceId && sourceIndex && targetIndex) !== undefined) {
      const result = swap(filteredStories[sourceId], sourceIndex, targetIndex)

      setFilteredStories({
        ...filteredStories,
        [sourceId]: result
      })
    }
  }

  // Update pin story
  const generateRequestBody = formData => {
    const getId = () => {
      if (pinStoryDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: pinStoryDetails?.parentWidgetId, groupId: pinStoryDetails?._id ?? pinStoryDetails?.id }
      } else {
        return { sectionId: pinStoryDetails?._id ?? pinStoryDetails?.id }
      }
    }

    // For hindi users
    const getBannerRequestBody = formData => {
      if (pickedMedia?.image) {
        return {
          banner: {
            title: formData[formFields.imageTitle.name],
            subTitle: formData[formFields.imageSubTitle.name],
            url: formData[formFields.imageNavigateTo.name],
            bannerImg: pickedMedia?.image?.filePath
          }
        }
      }
    }

    return {
      ...getId(),
      name: formData[formFields?.sectionName?.name],

      [formFields.title.name]: formData[formFields.title.name],
      [formFields.subTitle.name]: formData[formFields.subTitle.name],
      [formFields.moreUrl.name]: formData[formFields.moreUrl.name],
      [formFields.maxStories.name]: formData[formFields.maxStories.name],
      [formFields?.tags?.name]: formData[formFields?.tags?.name],

      pinStories: filteredStories?.selected?.map(filteredStory => filteredStory?._id ?? filteredStory?.id),

      // Common fields
      // [formFields?.template?.name]: formData[formFields?.template?.name],
      // [formFields?.templateType?.name]: formData[formFields?.templateType?.name],
      // [formFields?.mTemplateType?.name]: formData[formFields?.mTemplateType?.name],
      // [formFields?.dGrid?.name]: formData[formFields?.dGrid?.name],
      // [formFields?.mGrid?.name]: formData[formFields?.mGrid?.name],
      // [formFields?.dDataCol?.name]: formData[formFields?.dDataCol?.name],
      // [formFields?.mDataCol?.name]: formData[formFields?.mDataCol?.name],
      // [formFields.sectionName.name]: formData[formFields.sectionName.name],

      ...commonFieldConfigRequestGenerator(formFields, formData),
      [formFields?.position?.name]: formData[formFields?.position?.name],
      [formFields.contentType.name]: formData[formFields.contentType.name],
      [formFields.storyType.name]: formData[formFields.storyType.name],
      [formFields?.recencyStoryType?.name]: formData[formFields.recencyStoryType.name],
      [formFields?.widgetType?.name]: pinStoryDetails?.widgetType?.type,
      [formFields?.loadMore?.name]: formData[formFields.loadMore.name],
      [formFields?.isBigBreaking?.name]: formData[formFields.isBigBreaking.name],
      status: true,
      selectedCategories,
      [formFields?.headerLogo?.name]: formData[formFields?.headerLogo?.name] // Send the entire headerLogo object
    }
  }

  const performPinningStoriesUpdate = formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        handleWidgetModalClose()
        getPageDetails()
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    putApiCall(
      UPDATE_PAGE(pageDetails?._id, pinStoryDetails?.parentWidgetType?.endpointKey),
      generateRequestBody(formData),
      responseHandler
    )
  }

  // Create pin story
  const performPinningStroiesCreation = formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        handleWidgetModalClose()
        getPageDetails()
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    postApiCall(
      CREATE_PAGE_SECTION(pageDetails?._id, pinStoryDetails?.updatePinGroup),
      generateRequestBody(formData),
      responseHandler
    )
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      // Calling section story pinning update API of home and category pages
      performPinningStoriesUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performPinningStroiesCreation(formData)
    }
  }

  // GET API CALL
  const getTags = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setTags(response?.data)
      },
      onResponseFailed() { },
      onResponseError() { }
    }

    getApiCall(GET_TAGS(), responseHandler)
  }

  // ** Custom hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
    getValues
  } = useForm({ defaultValues })

  const shouldPinStories = filteredStories?.selected?.length < watch(formFields?.maxStories?.name)
  const selectedStoryType = watch(formFields?.storyType?.name)

  // ** Hooks
  useEffect(() => {
    if (open && pinStoryDetails) {
      setInitialValues(pinStoryDetails)
      if (!isNonEmptyArray(tags)) {
        getTags()
      }
    }
  }, [open])

  return {
    loading,

    tags,

    control,
    handleSubmit,
    errors,
    reset,
    onSubmit,
    watch,
    getValues,

    setSelectedCategories,

    pinStoryModalVisibility,

    handlePinStoriesModalUpload,
    handlePinStoriesModalOpen,
    handlePinStoriesModalClose,

    removePinnedStoriesHandler,

    filteredStories,

    handleWidgetModalClose,

    mediaModalType,
    setMediaModalType,

    pickedMedia,
    setPickedMedia,

    formFields,

    selectedStoryType,
    shouldPinStories,

    dragAndDropHandler,

    translation
  }
}
