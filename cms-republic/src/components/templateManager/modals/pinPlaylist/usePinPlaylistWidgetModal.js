import { useForm } from 'react-hook-form'
import { SAVE_MODE } from 'src/utils/Constants'
import { getFormFields } from './Constants'
import { useEffect, useState } from 'react'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CREATE_PAGE_SECTION, GET_PLAYLIST, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { filterSelectedUnselectedData } from 'src/utils'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { useAuth } from 'src/hooks/useAuth'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const usePinPlaylistWidgetModal = props => {
  //   ** Props
  const { open, mode, handleClose, pinPlaylistDetails, pageDetails, getPageDetails } = props

  // ** Custom Hooks
  const pinPlaylistTranslation = useTranslation(MODULE.commonEntities)?.pinPlaylist
  const { role } = useAuth()?.user

  //   ** States
  const [selectedCategories, setSelectedCategories] = useState()
  const [playlistResponse, setPlaylistResponse] = useState()
  const [pinModalVisibility, setPinModalVisibility] = useState(false)
  const [filteredPlaylist, setFilteredPlaylist] = useState()
  const [formFields, setFormFields] = useState(getFormFields(mode, role, pinPlaylistTranslation))

  //   ** Variables
  const defaultValues = {
    [formFields.title.name]: '',
    [formFields.subTitle.name]: '',
    [formFields.maxStories.name]: '',
    [formFields.moreUrl.name]: '',
    categoryL1: '',
    categoryL2: '',
    categoryL3: '',
    categoryL4: '',
    [formFields.template.name]: '',
    [formFields.sectionName.name]: '',
    [formFields.widgetType.name]: pinPlaylistDetails?.widgetType?.type
  }

  //   ** Methods
  const handlePinPlaylistModalOpen = () => {
    setPinModalVisibility(true)
  }

  const handlePinPlaylistModalUpload = newPinnedIDs => {
    handlePinPlaylistModalClose()
    const existingPinned = filteredPlaylist?.selected?.map(playlist => playlist?._id)
    const allPinned = existingPinned?.concat(newPinnedIDs)
    const filteredList = filterSelectedUnselectedData(playlistResponse, allPinned)
    setFilteredPlaylist(filteredList)
    if (watch(formFields.maxStories.name) < filteredList?.selected?.length) {
      setValue(formFields.maxStories.name, filteredList?.selected?.length)
    }
  }

  const removePinnedPlaylistHandler = id => {
    const filteredPinned = filteredPlaylist?.selected
      ?.filter(playlist => playlist?._id !== id)
      ?.map(playlist => playlist?._id)

    setFilteredPlaylist(filterSelectedUnselectedData(playlistResponse, filteredPinned))
  }

  const handlePinPlaylistModalClose = () => {
    setPinModalVisibility(false)
  }

  const handleWidgetModalClose = () => {
    setFilteredPlaylist(undefined)
    reset(defaultValues)
    handleClose()
  }

  const generateRequestBody = formData => {
    const getId = () => {
      if (pinPlaylistDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: pinPlaylistDetails?.parentWidgetId, groupId: pinPlaylistDetails?._id }
      } else {
        return { sectionId: pinPlaylistDetails?._id }
      }
    }

    return {
      ...getId(),
      [formFields.title.name]: formData[formFields.title.name],
      [formFields.subTitle.name]: formData[formFields.subTitle.name],
      [formFields.moreUrl.name]: formData[formFields.moreUrl.name],
      [formFields.maxStories.name]: formData[formFields.maxStories.name],

      pinPlaylist: filteredPlaylist?.selected
        ?.filter(filteredDatum => filteredDatum)
        ?.map(filteredDatum => filteredDatum?._id),

     // Common fields
     ...commonFieldConfigRequestGenerator(formFields,formData),
     [formFields?.contentType?.name]: formData[formFields?.contentType?.name],
     [formFields?.widgetType?.name]: pinPlaylistDetails?.widgetType?.type,

      status: true,
      selectedCategories
    }
  }

  const performPinPlaylistUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleWidgetModalClose()
        getPageDetails()
      }
    }

    putApiCall(
      UPDATE_PAGE(pageDetails?._id, pinPlaylistDetails?.parentWidgetType?.endpointKey,'template'),
      generateRequestBody(formData),
      responseHandler
    )
  }

  const performPinPlaylistCreation = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleWidgetModalClose()
        getPageDetails()
      }
    }

    postApiCall(
      CREATE_PAGE_SECTION(pageDetails?._id, pinPlaylistDetails?.updatePinGroup,'template'),
      generateRequestBody(formData),
      responseHandler
    )
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performPinPlaylistUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performPinPlaylistCreation(formData)
    }
  }

  const getPlaylist = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setPlaylistResponse(response?.data)
        if (!(pinPlaylistDetails?.widgetType?.pinPlaylistSectionVisibility === false)) {
          setFilteredPlaylist(filterSelectedUnselectedData(response?.data, pinPlaylistDetails?.pinPlaylist))
        }
      }
    }

    getApiCall(GET_PLAYLIST(), responseHandler)
  }

  const setInitialValues = details => {
    setFormFields(getFormFields(mode, role, pinPlaylistTranslation))

    setValue('categoryL1', details?.selectedCategories?.l1 ?? '')
    setValue('categoryL2', details?.selectedCategories?.l2 ?? '')
    setValue('categoryL3', details?.selectedCategories?.l3 ?? '')
    setValue('categoryL4', details?.selectedCategories?.l4 ?? '')

    setValue(formFields.title.name, details?.title)
    setValue(formFields.subTitle.name, details?.subTitle)
    setValue(formFields.maxStories.name, details?.maxStories)
    setValue(formFields.moreUrl.name, details?.moreUrl)

    // Common fields
    // setValue(formFields?.sectionName?.name, pinPlaylistDetails?.name)
    // setValue(formFields?.template?.name, pinPlaylistDetails?.template)
    // setValue(formFields?.templateType?.name, pinPlaylistDetails?.templateType)
    // setValue(formFields?.mTemplateType?.name, pinPlaylistDetails?.mTemplateType)

    // setValue(formFields?.dGrid?.name, pinPlaylistDetails?.dGrid)
    // setValue(formFields?.mGrid?.name, pinPlaylistDetails?.mGrid)
    // setValue(formFields?.dDataCol?.name, pinPlaylistDetails?.dDataCol)
    // setValue(formFields?.mDataCol?.name, pinPlaylistDetails?.mDataCol)

    commonFieldSetValues(formFields,pinPlaylistDetails,setValue)

    setValue(formFields?.contentType?.name, pinPlaylistDetails?.contentType)
    setValue(formFields?.widgetType?.name, pinPlaylistDetails?.widgetType?.type)
  }

  //   ** Custom hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
    getValues
  } = useForm({ defaultValues })

  // ** Hooks
  useEffect(() => {
    if (open && pinPlaylistDetails) {
      getPlaylist()
      setInitialValues(pinPlaylistDetails)
    }
  }, [open])

  return {
    control,
    errors,
    handleSubmit,
    watch,
    setValue,
    getValues,
    onSubmit,

    setSelectedCategories,

    handleWidgetModalClose,

    pinModalVisibility,

    handlePinPlaylistModalOpen,
    handlePinPlaylistModalUpload,
    handlePinPlaylistModalClose,

    filteredPlaylist,

    removePinnedPlaylistHandler,

    formFields,

    pinPlaylistTranslation
  }
}

export default usePinPlaylistWidgetModal
