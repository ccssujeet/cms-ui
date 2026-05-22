import { useForm } from 'react-hook-form'
import { SAVE_MODE, USER_TYPE } from 'src/utils/Constants'
import { getFormFields } from './Constants'
import { useEffect, useState } from 'react'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CREATE_PAGE_SECTION, GET_USERS, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { filterSelectedUnselectedData } from 'src/utils'
import { USER_STATUS } from 'src/hooks/users/useUserList'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const usePinAnchorWidgetModal = props => {
  //   ** Props
  const { open, mode, handleClose, pinAnchorDetails, pageDetails, getPageDetails } = props

  // ** Custom Hooks
  const pinAnchorTranslation = useTranslation(MODULE.commonEntities)?.pinAnchor

  //   ** States
  const [selectedCategories, setSelectedCategories] = useState()
  const [anchorResponse, setAnchorResponse] = useState()
  const [pinAnchorModalVisibility, setPinAnchorModalVisibility] = useState(false)
  const [filteredAnchor, setFilteredAnchor] = useState()
  const [formFields, setFormFields] = useState(getFormFields(mode, pinAnchorTranslation?.formField))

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
    [formFields.widgetType.name]: pinAnchorDetails?.widgetType?.type
  }

  //   ** Methods
  const handlePinAnchorModalOpen = () => {
    setPinAnchorModalVisibility(true)
  }

  const handlePinAnchorModalUpload = newPinnedIDs => {
    handlePinAnchorModalClose()
    const existingPinned = filteredAnchor?.selected?.map(debate => debate?._id)
    const allPinned = existingPinned?.concat(newPinnedIDs)
    const filteredList = filterSelectedUnselectedData(anchorResponse, allPinned)
    setFilteredAnchor(filteredList)
    if (watch(formFields.maxStories.name) < filteredList?.selected?.length) {
      setValue(formFields.maxStories.name, filteredList?.selected?.length)
    }
  }

  const removePinnedAnchorHandler = id => {
    const filteredPinned = filteredAnchor?.selected?.filter(anchor => anchor?._id !== id)?.map(anchor => anchor?._id)

    setFilteredAnchor(filterSelectedUnselectedData(anchorResponse, filteredPinned))
  }

  const setInitialValues = details => {
    setFormFields(getFormFields(mode, pinAnchorTranslation?.formField))

    setValue('categoryL1', details?.selectedCategories?.l1 ?? '')
    setValue('categoryL2', details?.selectedCategories?.l2 ?? '')
    setValue('categoryL3', details?.selectedCategories?.l3 ?? '')
    setValue('categoryL4', details?.selectedCategories?.l4 ?? '')

    setValue(formFields?.title?.name, details?.title)
    setValue(formFields?.subTitle?.name, details?.subTitle)
    setValue(formFields?.maxStories?.name, details?.maxStories)
    setValue(formFields?.moreUrl?.name, details?.moreUrl)


    commonFieldSetValues(formFields,details,setValue)

    setValue(formFields?.widgetType?.name, pinAnchorDetails?.widgetType?.type)
  }

  const handlePinAnchorModalClose = () => {
    setPinAnchorModalVisibility(false)
  }

  const handleWidgetModalClose = () => {
    setFilteredAnchor(undefined)
    reset(defaultValues)
    handleClose()
  }

  const generateRequestBody = formData => {
    const getId = () => {
      if (pinAnchorDetails?.parentWidgetId) {
        //Parent widget id is the main section id and it will be available only in group pin section.
        return { sectionId: pinAnchorDetails?.parentWidgetId, groupId: pinAnchorDetails?._id }
      } else {
        return { sectionId: pinAnchorDetails?._id }
      }
    }

    return {
      ...getId(),

      [formFields?.title?.name]: formData[formFields?.title?.name],
      [formFields?.subTitle?.name]: formData[formFields?.subTitle?.name],
      [formFields?.moreUrl?.name]: formData[formFields?.moreUrl?.name],
      [formFields?.maxStories?.name]: formData[formFields?.maxStories?.name],

      // Common fields
      ...commonFieldConfigRequestGenerator(formFields,formData),
      [formFields?.widgetType?.name]: pinAnchorDetails?.widgetType?.type,

      anchor: filteredAnchor?.selected
        ?.filter(filteredDatum => filteredDatum)
        ?.map(filteredDebate => filteredDebate?._id),

      status: true,
      selectedCategories

      // ...getLatestSelectedCategoryLevelAndId(selectedCategories)
    }
  }

  const performPinUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleWidgetModalClose()
        getPageDetails()
      }
    }

    putApiCall(
      UPDATE_PAGE(pageDetails?._id, pinAnchorDetails?.parentWidgetType?.endpointKey, 'template'),
      generateRequestBody(formData),
      responseHandler
    )
  }

  const performPinCreate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleWidgetModalClose()
        getPageDetails()
      }
    }
    postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, pinAnchorDetails?.updatePinGroup, 'template'), generateRequestBody(formData), responseHandler)
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performPinUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performPinCreate(formData)
    }
  }

  const getAnchor = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setAnchorResponse(response?.data)
        if (!(pinAnchorDetails?.widgetType?.pinAnchorSectionVisibility === false)) {
          setFilteredAnchor(filterSelectedUnselectedData(response?.data, pinAnchorDetails?.anchor))
        }
      }
    }

    getApiCall(GET_USERS(USER_STATUS.ACTIVE, '', '', '', '', '', USER_TYPE.ANCHOR), responseHandler)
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
    if (open && pinAnchorDetails) {
      getAnchor()
      setInitialValues(pinAnchorDetails)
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

    handleWidgetModalClose,

    selectedCategories,
    setSelectedCategories,

    anchorResponse,

    pinAnchorModalVisibility,

    handlePinAnchorModalOpen,
    handlePinAnchorModalUpload,
    handlePinAnchorModalClose,

    filteredAnchor,

    removePinnedAnchorHandler,

    formFields,

    pinAnchorTranslation
  }
}

export default usePinAnchorWidgetModal
