import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { formFields } from './constants'
import { SAVE_MODE } from 'src/utils/Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { UPSERT_STICKER } from 'src/services/http/EndPoints'
import toast from 'react-hot-toast'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const useUpsertSticker = props => {
  // ** Props
  const { mode, handleClose, selectedSticker, getStickers } = props

  // ** Custom hooks
  const stickerAndPrefixTransaltion = useTranslation(MODULE.stickerAndPrefix)

  // ** States
  const [loading, setLoading] = useState(false)

  // ** Variables
  const defaultValues = {
    categoryL1: [],
    [formFields.name.name]: null,
    [formFields.published.name]: formFields.published.defaultValue,
    [formFields.style.name]: formFields.style.options.STYLE_1.value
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
    setValue('categoryL1', selectedSticker?.categoryIds ?? selectedSticker?.categoryId ?? [])
    setValue(formFields.name.name, selectedSticker?.name)
    setValue(formFields.published.name, selectedSticker?.published || selectedSticker?.published == 1)
    setValue(
      formFields.style.name,
      Object.values(formFields.style.options).find(eachStyle => eachStyle.display === selectedSticker?.sticker?.name)
        ?.value
    )
  }

  const generateRequestBody = stickerInfo => {
    let request = {
      categoryIds: stickerInfo?.categoryL1 ?? [],
      name: stickerInfo?.[formFields.name.name],
      published: stickerInfo?.[formFields.published.name],
      sticker: formFields.style.options?.[stickerInfo?.[formFields.style.name]]?.request
    }

    return request
  }

  const performUpsertSticker = formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        handleCloseModal()
        if (getStickers) {
          getStickers()
        }
        toast.success(`${mode.display} successfully `, {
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
      postApiCall(UPSERT_STICKER('add'), generateRequestBody(formData), responseHandler)
    } else if (mode === SAVE_MODE.UPDATE) {
      putApiCall(UPSERT_STICKER(selectedSticker?._id), generateRequestBody(formData), responseHandler)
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
    if (mode && selectedSticker) {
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

    performUpsertSticker,

    handleCloseModal,

    stickerAndPrefixTransaltion
  }
}

export default useUpsertSticker
