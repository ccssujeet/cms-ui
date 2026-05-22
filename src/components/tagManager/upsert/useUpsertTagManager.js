import { SAVE_MODE } from 'src/utils/Constants'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { postApiCall, putApiCall } from '../../../services/http/HttpClient'
import { CREATE_TAG, UPDATE_TAG_BY_ID } from '../../../services/http/EndPoints'
import { useEffect, useState } from 'react'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const defaultError = yup.object().shape({
  name: yup.string().required('Name is required.'),
  type: yup.string().required('Please select type.'),
  slug: yup.string().required('Slug is required.'),

  image: yup.string()
})

const defaultValues = {
  name: '',
  type: '',
  image: '',
  description: '',
  meta_keyword: [],
  meta_title: '',
  meta_description: '',
  alternative_word: [],
  not_including: [],
  slug: '',
  isActive: true
}

export const useUpsertTagManager = props => {
  // ** Props
  const { editTag, openDialog, setOpenDialog, setGetResponseFlag, getRTagsFx } = props

  // ** States
  const [mediaModalType, setMediaModalType] = useState()
  const [disableButton, setDisableButton] = useState()

  const [pickedMedia, setPickedMedia] = useState({
    image: {},
    video: {}
  })

  // ** Custom hooks
  const tagPersonalityTranslation = useTranslation(MODULE.tagAndPersonality)

  // ** Methods
  const handleClose = () => {
    reset()
    setOpenDialog(undefined)
    setMediaModalType(undefined)
    setPickedMedia(undefined)
  }

  const handleMediaUpload = mode => {
    setMediaModalType(undefined)
  }

  const handleMediaModalClose = () => {
    setMediaModalType(undefined)
    setPickedMedia(undefined)
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    setError
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(defaultError) })

  const generatePayload = formData => {
    let tempData = { ...formData }
    let alternative_word = formData.alternative_word
    let not_including = formData.not_including
    tempData.alternative_word = alternative_word
    tempData.not_including = not_including
    tempData.image = pickedMedia?.image
    let meta_keyword = [...formData.meta_keyword].join(',')
    let meta_title = formData.meta_title
    let meta_description = formData.meta_description

    tempData.meta_keyword = meta_keyword
    tempData.metaTitle = meta_title
    tempData.metaDescription = meta_description

    return tempData
  }

  const onSubmit = formData => {
    let payload = generatePayload(formData)
    setDisableButton(true)
    if (openDialog.type === SAVE_MODE.UPDATE.type) {
      const responseHandler = {
        onResponseSuccess(_) {
          handleClose()
          setGetResponseFlag(pre => !pre)
          getRTagsFx()
          setDisableButton(false)
        },
        onResponseFailed(responseFail) {
          responseFail?.slug && setError('slug', { type: 'slug', message: responseHandler?.slug })
          setDisableButton(false)
        }
      }
      putApiCall(UPDATE_TAG_BY_ID(editTag?._id), payload, responseHandler)
    } else if (openDialog.type === SAVE_MODE.CREATE.type) {
      const responseHandler = {
        onResponseSuccess(_) {
          handleClose()
          setGetResponseFlag(pre => !pre)
          getRTagsFx()
          setDisableButton(false)
        },
        onResponseFailed(responseFail) {
          responseFail?.slug && setError('slug', { type: 'slug', message: responseFail?.slug })
          setDisableButton(false)
        }
      }

      postApiCall(CREATE_TAG, payload, responseHandler)
    }
  }

  const setValuesInForm = () => {
    const metaKeywords = editTag?.meta_keyword?.trim()
    ? editTag.meta_keyword.split(',').filter(keyword => keyword.trim() !== "")
    : [];
    
    setValue('name', editTag?.name)
    setValue('type', editTag?.type)
    setValue('description', editTag?.description)
    setValue('slug', editTag?.slug)
    setValue('alternative_word', editTag?.alternative_word || [])
    setValue('not_including', editTag?.not_including || [])
    setPickedMedia({ image: editTag?.image })
    setValue('image', '')
    setValue('isActive', editTag?.isActive)
    setValue('meta_keyword', metaKeywords)
    setValue('meta_title', editTag?.meta_title)
    setValue('meta_description', editTag?.meta_description)
  }

  useEffect(() => {
    if (openDialog?.type === SAVE_MODE.UPDATE.type) {
      setValuesInForm()
    }
  }, [openDialog])

  return {
    mediaModalType,
    setMediaModalType,

    pickedMedia,
    setPickedMedia,
    handleClose,
    handleMediaUpload,
    handleMediaModalClose,
    setValue,
    control,
    handleSubmit,
    errors,

    onSubmit,
    disableButton,
    
    tagPersonalityTranslation
  }
}
