import { useForm } from 'react-hook-form'
import { formFields } from './constants'
import { useEffect, useState } from 'react'
import { UPSERT_PREFIX } from 'src/services/http/EndPoints'
import { SAVE_MODE } from 'src/utils/Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import toast from 'react-hot-toast'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const useUpsertPrefix = props => {
  // ** Props
  const { mode, handleClose, selectedPrefix, getPrefixes } = props

  // ** Custom hooks
  const stickerAndPrefixTransaltion = useTranslation(MODULE.stickerAndPrefix)

  // ** States
  const [loading, setLoading] = useState()

  // ** Variables
  const defaultValues = {
    categoryL1: [],
    [formFields.name.name]: null,
    [formFields.published.name]: formFields.published.defaultValue
  }

  // ** Methods
  const handleCloseModal = () => {
    reset(defaultValues)
    if (handleClose) {
      handleClose()
    }
    setLoading(false)
  }

  const setInitialValues = () => {
    setValue('categoryL1', selectedPrefix?.categoryIds ?? [])
    setValue(formFields.name.name, selectedPrefix?.name)
    setValue(formFields.published.name, selectedPrefix?.published || selectedPrefix?.published == 1)
  }

  const generateRequestBody = prefixInfo => {
    let request = {
      categoryIds: prefixInfo?.categoryL1 ?? [],
      name: prefixInfo?.[formFields.name.name],
      published: prefixInfo?.[formFields.published.name]
    }

    if (mode === SAVE_MODE.UPDATE) {
      request['prefixId'] = selectedPrefix?._id
    }

    return request
  }

  const performUpsertPrefix = formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        handleCloseModal()
        if (getPrefixes) {
          getPrefixes()
        }
        toast.success(`${mode.display || ''} successfully `, {
          position: 'top-center'
        })
      },
      onResponseFailed() {
        handleCloseModal()
      },
      onResponseError() {
        handleCloseModal()
      }
    }
    if (mode === SAVE_MODE.CREATE) {
      postApiCall(UPSERT_PREFIX('add'), generateRequestBody(formData), responseHandler)
    } else if (mode === SAVE_MODE.UPDATE) {
      putApiCall(UPSERT_PREFIX('update'), generateRequestBody(formData), responseHandler)
    }
  }

  // ** Hooks
  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
    reset
  } = useForm({ defaultValues })

  useEffect(() => {
    if (mode && selectedPrefix) {
      setInitialValues()
    }
  }, [mode])

  return {
    control,
    errors,
    setValue,
    watch,
    handleSubmit,

    loading,
    setLoading,

    performUpsertPrefix,

    handleCloseModal,

    stickerAndPrefixTransaltion
  }
}

export default useUpsertPrefix
