import { useForm } from 'react-hook-form'
import { CREATE_BREAKING_NEWS, UPDATE_BREAKING_NEWS } from 'src/services/http/EndPoints'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { useEffect, useState } from 'react'
import { successMsg } from 'src/helper/alert-message'
import { BREAKING_NEWS_TYPE, SAVE_MODE } from 'src/utils/Constants'
import { CONTENT_TYPE, FORMFIELDS } from './Constants'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

export const useUpsertBreakingNewsWidget = props => {
  // ** Props
  const { mode, selectedBreakingNewInfo, breakingNewsType, handleClose, getBreakingNews } = props

  // ** States
  const [categories, setCategories] = useState({
    l1: '',
    l2: '',
    l3: '',
    l4: ''
  })
  const [pinStoryModal, setPinStoryModal] = useState()
  const [filteredStories, setFilteredStories] = useState({ selected: [] })
  const [mediaModalType, setMediaModalType] = useState()
  const [pickedMedia, setPickedMedia] = useState({ image: { url: selectedBreakingNewInfo?.thumbnailImage } ?? '' })

  const [selectedFormField, setSelectedFormField] = useState(
    selectedBreakingNewInfo?.contentType ?? CONTENT_TYPE.MANAUAL.value
  )

  // ** Variables
  const defaultValues = {
    pinnedStoryId: '',
    validityDate: new Date(),
    subTitle: '',
    thumbnailImage: '',
    url: '',
    icons: '',
    isActive: true,
    pinnedRelatedStory: [],
    contentType: CONTENT_TYPE.MANAUAL.value
  }

  // ** Custom Hooks
  const newsTranslation = useTranslation(MODULE.newsManagement)

  // ** Methods
  const initializeFormFields = () => {
    setFilteredStories({
      selected: [
        {
          _id: selectedBreakingNewInfo?.pinnedStoryId ?? '',
          mid_heading: selectedBreakingNewInfo?.mid_heading ?? '',
          images: selectedBreakingNewInfo?.images ?? {}
        }
      ]
    })
    setValue('pinnedStoryId', selectedBreakingNewInfo?.pinnedStoryId ?? '')
    setValue('validityDate', selectedBreakingNewInfo?.validityDate ?? new Date())
    setValue('subTitle', selectedBreakingNewInfo?.subTitle ?? '')
    setValue('thumbnailImage', selectedBreakingNewInfo?.thumbnailImage ?? '')
    setValue('url', selectedBreakingNewInfo?.url ?? '')
    setValue('contentType', selectedBreakingNewInfo?.contentType)
    setValue('isActive', selectedBreakingNewInfo?.isActive ?? true)
    setValue('pinnedRelatedStory', selectedBreakingNewInfo?.pinnedRelatedStory ?? [])
    setValue(FORMFIELDS.icons.name, selectedBreakingNewInfo?.icons)
  }

  const handleModalCloseAndResetFields = () => {
    reset(defaultValues)
    setPickedMedia({ image: null })
    setSelectedFormField(CONTENT_TYPE.MANAUAL.value)
    handleClose()
  }

  const handleMediaModalClose = () => {
    setMediaModalType(false)
  }

  const handleImageUpload = () => {
    setMediaModalType(false)
  }

  const handlePinStoryUpload = newPinnedStories => {
    setValue(FORMFIELDS?.[selectedFormField]?.pinnedStoryId?.name, newPinnedStories?.[0]?._id)
    setFilteredStories({
      selected: newPinnedStories
    })
    setPinStoryModal(false)
  }

  const clearPinnedStory = () => {
    setFilteredStories({
      selected: []
    })

    setValue(FORMFIELDS?.[selectedFormField]?.pinnedStoryId?.name, '')
  }

  const updateFormFieldsByContentType = contentType => {
    if (contentType === CONTENT_TYPE.STORY.value) {
      setValue(FORMFIELDS?.[contentType]?.subTitle?.name, '')
      setValue(FORMFIELDS?.[contentType]?.url?.name, '')
    } else if (contentType === CONTENT_TYPE.LIVETV.value) {
      setValue(FORMFIELDS?.[contentType]?.subTitle?.name, '')
      setValue(FORMFIELDS?.[contentType]?.url?.name, 'livetv')
    } else if (contentType === CONTENT_TYPE.MANAUAL.value) {
      setValue(FORMFIELDS?.[contentType]?.subTitle?.name, '')
      setValue(FORMFIELDS?.[contentType]?.url?.name, '')
    }
  }

  const generateRequestBody = formData => {
    const getPinnedRelatedStories = () => {
      if (breakingNewsType === BREAKING_NEWS_TYPE.BIG_BREAKING_NEWS) {
        return {
          pinnedRelatedStory: [formData.pinnedRelatedStory] ?? []
        }
      }
    }

    return {
      ...(formData?.pinnedStoryId && { pinnedStoryId: formData?.pinnedStoryId }),
      breakingNewsType: breakingNewsType?.requestValue, // select type for BREAKINGNEWS or GLOBALBREAKINGNEWS or BIGBREAKINGNEWS
      subTitle: formData?.subTitle, // from story
      thumbnailImage: pickedMedia?.image?.url, // from story
      icons: formData?.icons,
      url: formData?.url, // from story
      validityDate: formData?.validityDate,
      isActive: formData?.isActive,
      contentType: formData?.contentType,

      ...getPinnedRelatedStories()
    }
  }

  const handleSaveBreakingNews = formData => {
    if (mode === SAVE_MODE.CREATE) {
      const responseHandler = {
        onResponseSuccess(response) {
          handleModalCloseAndResetFields()
          getBreakingNews()
          successMsg(response?.message ?? `${breakingNewsType.display} is successfully created`)
        }
      }

      postApiCall(CREATE_BREAKING_NEWS, generateRequestBody(formData), responseHandler)
    } else if (mode === SAVE_MODE.UPDATE) {
      const responseHandler = {
        onResponseSuccess(response) {
          handleModalCloseAndResetFields()
          getBreakingNews()
          successMsg(response?.message ?? `${breakingNewsType.display} is successfully Updated`)
        }
      }

      putApiCall(UPDATE_BREAKING_NEWS(selectedBreakingNewInfo?._id), generateRequestBody(formData), responseHandler)
    }
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
    setValue
  } = useForm({ defaultValues })

  useEffect(() => {
    if (selectedBreakingNewInfo) {
      initializeFormFields()
    }
  }, [selectedBreakingNewInfo])

  return {
    control,
    handleSubmit,
    errors,
    watch,
    reset,

    handleSaveBreakingNews,

    mediaModalType,
    setMediaModalType,

    handleMediaModalClose,

    pickedMedia,
    setPickedMedia,

    handleImageUpload,
    handleModalCloseAndResetFields,

    selectedFormField,
    setSelectedFormField,

    categories,
    setCategories,

    updateFormFieldsByContentType,

    pinStoryModal,
    setPinStoryModal,

    filteredStories,
    clearPinnedStory,
    handlePinStoryUpload,

    newsTranslation
  }
}
