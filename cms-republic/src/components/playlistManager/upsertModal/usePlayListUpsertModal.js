import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { UPSERT_PLAYLIST } from 'src/services/http/EndPoints'

import { SAVE_MODE } from 'src/utils/Constants'
import { playlistformFields } from './Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { toast } from 'react-hot-toast'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const usePlayListUpsert = props => {
  // ** Props
  const { mode, playlistDetails, defaultValue, getPlayList, handleUpsertPlaylistModalClose } = props

  // ** States
  const [_, setCategories] = useState()
  const [__, setSelectedCategories] = useState()
  const [filteredStories, setFilteredStories] = useState({ selected: [] })
  const [mediaModalType, setMediaModalType] = useState()
  const [pinStoryWidget, setPinStoryWidget] = useState()
  const [pickedWidget, setPickedWidget] = useState()
  const [UpsertPlayListResponse, setUpsertPlayListResponse] = useState()
  const [pinStoryModalVisibility, setPinStoryModalVisibility] = useState(false)
  const [uploadFlag, setUploadFlag] = useState(false)

  const [pickedMedia, setPickedMedia] = useState({
    image: {},
    video: {}
  })

  // ** Custom hooks
  const playlistTranslation = useTranslation(MODULE.playlistManager)
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Variables
  const defaultValues = {
    categoryL1: defaultValue ?? '',
    categoryL2: '',
    [playlistformFields.image.name]: '',
    [playlistformFields.playlist_name.name]: '',
    [playlistformFields.slug.name]: '',
    [playlistformFields.pinStories.name]: '',
    [playlistformFields.recommended_story.name]: '',
    [playlistformFields.meta_title.name]: '',
    [playlistformFields.meta_key.name]: [],
    [playlistformFields.meta_desc.name]: ''
  }

  // ** Methods
  const handleMediaModalClose = () => {
    setMediaModalType(undefined)
  }

  const handleImageUpload = event => {
    setMediaModalType(undefined)
    setValue(playlistformFields?.image?.name, pickedMedia)
  }

  const handlePinStoriesModalOpen = () => {
    setPinStoryModalVisibility(true)
  }

  const handlePinStoriesModalClose = () => {
    setPinStoryModalVisibility(false)
  }

  const closeUpsertModalHandler = () => {
    handleUpsertPlaylistModalClose()
    resetHandler()
  }

  const handlePinStoriesModalUpload = pinnedStories => {
    handlePinStoriesModalClose()

    setFilteredStories({ selected: [...filteredStories.selected, ...pinnedStories] })
  }

  const removePinnedStoriesHandler = id => {
    const filteredPinnedStories = filteredStories?.selected
      ?.filter(eachStory => eachStory?._id !== id)
      ?.map(eachStory => eachStory)

    setFilteredStories({ selected: filteredPinnedStories })
  }

  const generateRequestBody = formData => {
    return {
      name: formData.name,
      slug: formData.slug,
      ...getBannerRequestBody(),
      pinStories: filteredStories?.selected?.map(filteredStory => filteredStory?._id),
      meta_title: formData.meta_title,
      meta_desc: formData.meta_desc,
      meta_key: [...formData.meta_key].join(',')
    }
  }

  const resetHandler = () => {
    reset(defaultValues)
    setPickedMedia({ image: {} })
    setMediaModalType(undefined)
    setFilteredStories({ selected: [] })
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.CREATE) {
      const responseHandler = {
        onResponseSuccess(response) {
          closeUpsertModalHandler()
          getPlayList()
          toast.success('Playlist created successfully')
        }
      }

      postApiCall(UPSERT_PLAYLIST(), generateRequestBody(formData), responseHandler)
    } else if (mode === SAVE_MODE.UPDATE) {
      const responseHandler = {
        onResponseSuccess(response) {
          closeUpsertModalHandler()
          getPlayList()
          toast.success('Playlist updated successfully')
        }
      }

      putApiCall(UPSERT_PLAYLIST(playlistDetails?._id), generateRequestBody(formData), responseHandler)
    }
  }

  const setCategoryTypeWiseInitialvalues = () => {
    setValue(playlistformFields.playlist_name.name, playlistDetails?.name)
    setValue(playlistformFields.slug.name, playlistDetails?.slug)
    setValue(playlistformFields.meta_title.name, playlistDetails?.meta_title)
    setValue(playlistformFields.meta_desc.name, playlistDetails?.meta_desc)
    setValue(playlistformFields.meta_key.name, playlistDetails?.meta_key?.split(','))
    setValue(playlistformFields.image.name, playlistDetails?.image ?? '')
    setFilteredStories({ selected: playlistDetails.pinStories })
  }

  // Pin Stories
  const handlePinStoryWidgetModalOpen = widgetDetails => {
    setPinStoryWidget(SAVE_MODE.UPDATE)
    setPickedWidget(widgetDetails)
  }

  const handlePinStoryWidgetModalClose = () => {
    setPinStoryWidget(undefined)
  }

  const getBannerRequestBody = () => {
    if (pickedMedia?.image) {
      return {
        image: {
          title: pickedMedia?.image?.title,
          alt: pickedMedia?.image?.alt,
          caption: pickedMedia?.image?.caption,
          source: pickedMedia?.image?.filePath,
          filePath: pickedMedia?.image?.filePath,
          fileName: pickedMedia?.image?.fileName
        }
      }
    }
  }

  const setInitialValues = () => {
    setValue('categoryL1', playlistDetails?.categoryId ?? '')
    setValue('categoryL2', playlistDetails?.subCategoryId ?? '')
    setCategoryTypeWiseInitialvalues()
    setPickedMedia({
      image: playlistDetails?.image ? playlistDetails?.image : {}
    })
    setValue(playlistformFields?.image?.name, playlistDetails?.image)
  }

  // ** Hooks
  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
    reset,
    setValue,
    clearErrors
  } = useForm({ defaultValues })

  useEffect(() => {
    if (playlistDetails) {
      setInitialValues()
    }
  }, [mode, playlistDetails])

  useEffect(() => {
    if (pickedMedia?.image?.filePath) {
      clearErrors([playlistformFields?.image?.name ?? ''])
      setValue(playlistformFields.image.name, pickedMedia)
    } else {
      setValue(playlistformFields.image.name, '')
    }
  }, [pickedMedia, watch])

  return {
    uploadFlag,
    setUploadFlag,

    control,
    errors,
    handleSubmit,
    watch,
    reset,
    onSubmit,
    setValue,

    setCategories,

    handlePinStoriesModalUpload,

    mediaModalType,
    filteredStories,

    setMediaModalType,

    handleMediaModalClose,

    pickedMedia,
    setPickedMedia,
    pinStoryWidget,
    pickedWidget,
    setSelectedCategories,
    handleImageUpload,

    handlePinStoriesModalClose,
    handlePinStoryWidgetModalOpen,
    handlePinStoryWidgetModalClose,

    removePinnedStoriesHandler,
    handlePinStoriesModalOpen,
    closeUpsertModalHandler,

    UpsertPlayListResponse,
    setUpsertPlayListResponse,

    pinStoryModalVisibility,

    commonEntitiesTranslation,
    playlistTranslation
  }
}

export default usePlayListUpsert
