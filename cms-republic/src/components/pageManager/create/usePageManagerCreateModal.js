import { useForm } from 'react-hook-form'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { useEffect, useState } from 'react'
import { CREATE_PAGE, TEMPLATE, UPDATE_CREATE, UPDATE_MAIN_PAGE } from 'src/services/http/EndPoints'
import { SAVE_MODE } from 'src/utils/Constants'


export const usePageManagerCreateModal = props => {
  const catConfig = {
    categoryL1: {
      required: false,
      visibility: true
    },
    categoryL2: {
      required: false,
      visibility: true
    },
    categoryL3: {
      required: false,
      visibility: true
    },
    categoryL4: {
      required: false,
      visibility: true
    }
  }

  const { getPageList, handleClose, homepageWidgetListResponse, mode } = props
  const [mediaModalType, setMediaModalType] = useState()
  const [templateList, setTemplateList] = useState([])
  const [selectedCategories, setSelectedCategories] = useState()


  const defaultValues = {
    title: homepageWidgetListResponse?.title || '',
    slug: homepageWidgetListResponse?.slug || '',
    platform: homepageWidgetListResponse?.platform || 'WEB',
    template: homepageWidgetListResponse?.template || null,
    status: homepageWidgetListResponse?.status || true,
    bgColor: homepageWidgetListResponse?.bgColor || null,
  }

  const pageModalCloseHandler = () => {
    reset(defaultValues)
    handleClose()
  }

  const resetValuesAndRefreshPageList = () => {
    reset(defaultValues)
    getPageList()
    setMode(undefined)
  }

  function onSubmit(formData) {

  
    const responseHandler = {
      onResponseSuccess(_) {
        resetValuesAndRefreshPageList()
      }
    }

    if (mode === SAVE_MODE.UPDATE) {
      putApiCall(UPDATE_MAIN_PAGE(homepageWidgetListResponse?._id), formData, responseHandler)
    } else if (mode === SAVE_MODE.CREATE) {

    // Get category ID 
      if (formData?.categoryL1 && formData?.categoryL2 && formData?.categoryL3 && formData?.categoryL4) {
        formData.categoryId = formData?.categoryL4
      } else if (formData?.categoryL1 && formData?.categoryL2 && formData?.categoryL3) {
        formData.categoryId = formData?.categoryL3
      } else if (formData?.categoryL1 && formData?.categoryL2) {
        formData.categoryId = formData?.categoryL2
      } else if (formData?.categoryL1) {
        formData.categoryId = formData?.categoryL1
      }
      delete formData?.categoryL1
      delete formData?.categoryL2
      delete formData?.categoryL3
      delete formData?.categoryL4



      postApiCall(CREATE_PAGE, formData, responseHandler)
    }
  }



  // GET API CALL
  const getLemplateList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setTemplateList(response?.data)
      }
    }
    getApiCall(TEMPLATE({}), responseHandler)
  }

  useEffect(() => {
    getLemplateList()
  }, [])
  useEffect(() => {

    reset(defaultValues)
  }, [homepageWidgetListResponse])

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({ defaultValues })

  return {
    control,
    watch,
    handleSubmit,
    onSubmit,
    reset,
    errors,
    watch,

    mediaModalType,
    setMediaModalType,

    pageModalCloseHandler,

    templateList,

    catConfig,
    selectedCategories,
    setSelectedCategories,
  }
}
