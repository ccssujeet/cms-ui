import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { formfields } from './Constants'
import { SAVE_MODE, TRENDING_BAR_SOURCE } from '../../../utils/Constants'
import { postApiCall, putApiCall } from '../../../services/http/HttpClient'
import { UPSERT_TRENDING_BAR } from '../../../services/http/EndPoints'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'

export const useUpsertTrendingBar = prop => {
  // ** Props
  const { trendingBarInfo, handleClose, mode, sourcePage, getPageDetails, pageDetails } = prop

  // ** States
  const [_, setCategories] = useState()
  const [loading, setLoading] = useState()

  // ** Custom hooks
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Variables
  const defaultValues = {
    [formfields.keyword.name]: '',
    [formfields.headline.name]: '',
    [formfields.url.name]: '',
    [formfields.type.name]: '',
    [formfields.status.name]: ''
  }

  const values = {
    [formfields.keyword.name]: '',
    [formfields.headline.name]: '',
    [formfields.url.name]: '',
    [formfields.type.name]: sourcePage?.value ?? '',
    [formfields.status.name]: true
  }

  // ** Methods
  const trendingBarModalCloseHandler = () => {
    resetForm()
    setLoading(false)
    handleClose()
  }

  const resetForm = () => {
    reset(defaultValues)
  }

  const generatePayload = formData => {
    const copyFormData = {
      ...formData,
      ...(sourcePage.value === TRENDING_BAR_SOURCE.CATEGORY.value ||
      sourcePage.value === TRENDING_BAR_SOURCE.STORY.value
        ? { categoryId: pageDetails?.categoryId }
        : {})
    }

    return copyFormData
  }

  const setFormValueForEdit = () => {
    setValue(formfields.keyword.name, trendingBarInfo?.keyword)
    setValue(formfields.headline.name, trendingBarInfo?.headline)
    setValue(formfields.url.name, trendingBarInfo?.url)
    setValue(formfields.status.name, trendingBarInfo?.status)
    setValue('categoryL1', trendingBarInfo?.categoryId)
  }

  // API CALL
  const upsertApiCall = (upsetApiCallMethod, endpoint, payload) => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess() {
        trendingBarModalCloseHandler()
        getPageDetails()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    upsetApiCallMethod(endpoint, payload, responseHandler)
  }

  const handleTrendingBarForm = formData => {
    if (mode.type === SAVE_MODE.CREATE.type) {
      // create api call
      upsertApiCall(postApiCall, UPSERT_TRENDING_BAR(), generatePayload(formData))
    } else if (mode.type === SAVE_MODE.UPDATE.type) {
      //put api call
      upsertApiCall(putApiCall, UPSERT_TRENDING_BAR(trendingBarInfo?._id), generatePayload(formData))
    }
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm({ values })

  useEffect(() => {
    if (trendingBarInfo) {
      setFormValueForEdit()
    }
  }, [trendingBarInfo])

  return {
    loading,

    trendingBarModalCloseHandler,

    control,
    watch,
    handleSubmit,
    errors,
    reset,

    setCategories,

    handleTrendingBarForm,

    resetForm,

    commonEntitiesTranslation
  }
}
