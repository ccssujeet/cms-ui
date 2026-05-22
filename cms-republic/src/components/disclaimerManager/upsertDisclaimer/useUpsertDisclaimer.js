import { useForm } from 'react-hook-form'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { useEffect, useState } from 'react'
import { SAVE_MODE } from 'src/utils/Constants'
import { useAxios } from 'src/hooks/useAxios'
import { GET_TAGS, GET_USERS, UPSERT_DISCLAIMER } from 'src/services/http/EndPoints'
import { USER_STATUS } from 'src/hooks/users/useUserList'
import { useAuth } from 'src/hooks/useAuth'
import { FORMFIELDS } from './Constants'
import { successMsg } from 'src/helper/alert-message'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { useRouter } from 'next/router'

export const useUpsertDisclaimer = props => {
    // ** hooks
    const router = useRouter()

  // ** Props
  const { mode, id } = props

  // ** States
  const [disclaimerDescription, setDisclaimerDescription] = useState()
  const [selectedTags, setSelectedTags] = useState([])
  const [selectedAuthors, setSelectedAuthors] = useState([])
  const [disclaimerDetail, setDisclaimerDetail] = useState()

  // ** Custom hooks
  const { domain: language } = useAuth()?.user
  const { response: authors } = useAxios(GET_USERS(USER_STATUS.ACTIVE))
  const { response: tags } = useAxios(GET_TAGS(language))
  const disclaimerTranslation = useTranslation(MODULE.disclaimerManager)

  // ** Variables
  const defaultValues = {
    [FORMFIELDS.title.name]: '',

    [FORMFIELDS.author_id.name]: [],
    [FORMFIELDS.tag_id.name]: [],
    [FORMFIELDS.categories.config.categoryL1.name]: [],

    [FORMFIELDS.valid_till.name]: new Date() + 1,
    [FORMFIELDS.valid_from.name]: new Date(),

    [FORMFIELDS.footer_content.name]: '',
    [FORMFIELDS.isActive.name]: true
  }

  // ** Methods
  const handleTagsChange = (_, newValue) => {
    setSelectedTags(newValue)
  }

  const handleAuthorChange = (_, newValue) => {
    setSelectedAuthors(newValue)
  }

  const resetForm = () => {
    setFormValueForEdit(disclaimerDetail)
  }

  const generatePayload = formData => {
    let payload = { ...formData }
    payload.author_id = selectedAuthors
    payload.tag_id = selectedTags
    payload.category_id = watch('categoryL1')

    payload.footer_content = disclaimerDescription

    delete payload.categoryL1
    delete payload.categoryL2
    delete payload.categoryL3
    delete payload.categoryL4

    return payload
  }

  const onSubmit = formData => {
    if (formData.valid_till && new Date() >= formData.valid_till && mode?.type === SAVE_MODE.CREATE.type) {
      setError(FORMFIELDS.valid_till.name, { type: 'minimum Date', message: 'Valid Till date should be a future date' })

      return
    }

    if (formData.valid_from >= formData.valid_till) {
      setError(FORMFIELDS.valid_till.name, { message: 'Valid till date has to be greater than Valid from date.' })

      return
    }

    if (mode?.type === SAVE_MODE.CREATE.type) {
      const responseHandler = {
        onResponseSuccess(response) {
          successMsg(`Disclaimer successfully created`)
          router.push('/disclaimer-manager')
        }
      }
      postApiCall(UPSERT_DISCLAIMER(), generatePayload(formData), responseHandler)
    } else if (mode?.type === SAVE_MODE.UPDATE.type) {
      const responseHandler = {
        onResponseSuccess(response) {
          successMsg(`Disclaimer successfully updated`)
          router.push('/disclaimer-manager')
        }
      }
      putApiCall(UPSERT_DISCLAIMER(disclaimerDetail?._id), generatePayload(formData), responseHandler)
    }
  }

  const setFormValueForEdit = (disclaimerDetail) => {
    setValue(FORMFIELDS.title.name, disclaimerDetail?.title ?? '')

    setValue(FORMFIELDS.author_id.name, disclaimerDetail?.author_id ?? [])
    setValue(FORMFIELDS.tag_id.name, disclaimerDetail?.tag_id ?? [])
    setValue(FORMFIELDS.categories.config.categoryL1.name, disclaimerDetail?.category_id ?? [])

    setValue(FORMFIELDS.valid_till.name, disclaimerDetail?.valid_till ?? new Date() + 1)
    setValue(FORMFIELDS.valid_from.name, disclaimerDetail?.valid_from ?? new Date())

    setValue(FORMFIELDS.footer_content.name, disclaimerDetail?.footer_content ?? '')
    setValue(FORMFIELDS.isActive.name, disclaimerDetail?.isActive ?? true)

    setSelectedTags(disclaimerDetail?.tag_id ?? [])
    setSelectedAuthors(disclaimerDetail?.author_id ?? [])
  }

  const getDisclaimerDetailById = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        if (response?.data) {
          setDisclaimerDetail(response?.data)
          setFormValueForEdit(response?.data)
        }
      }
    }
    getApiCall(UPSERT_DISCLAIMER(id), responseHandler)
  }

  // Hooks
  useEffect(() => {
    if (id && mode?.type === SAVE_MODE.UPDATE.type) {
      getDisclaimerDetailById()
    }
  }, [id, mode])

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    setError
  } = useForm({ defaultValues })

  return {
    control,
    watch,
    handleSubmit,
    errors,
    setValue,
    onSubmit,

    setDisclaimerDescription,

    handleTagsChange,
    selectedTags,
    setSelectedTags,

    handleAuthorChange,
    selectedAuthors,

    authors,
    tags,

    resetForm,

    disclaimerTranslation
  }
}
