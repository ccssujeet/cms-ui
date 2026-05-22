import { useEffect, useState } from 'react'
import { getFormFields } from './Constants'
import { useForm } from 'react-hook-form'
import { SAVE_MODE } from 'src/utils/Constants'
import { putApiCall } from 'src/services/http/HttpClient'
import { UPDATE_HOMEPAGE } from 'src/services/http/EndPoints'
import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const useSeo = props => {
  // ** Props
  const { open, mode, handleClose, seoDetails, pageDetails, getPageDetails } = props

  // ** Custom hooks
  const { role } = useAuth()?.user
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** States
  const [loading, setLoading] = useState(false)
  const [formFields, setFormFields] = useState(getFormFields(mode, role))

  // ** variables
  const values = Object.values(formFields).reduce((finalValue, currentValue) => {
    if (currentValue === formFields.metaKeywords) {
      finalValue[currentValue.name] = seoDetails?.[currentValue.requestKey]?.split(',') ?? []
    } else {
      finalValue[currentValue.name] = seoDetails?.[currentValue.requestKey]
    }

    return finalValue
  }, {})

  // ** Methods

  const generateRequestBody = formData => {
    return {
      seoContent: Object.values(formFields).reduce((finalValue, currentValue) => {
        if (currentValue === formFields.metaKeywords) {
          finalValue[currentValue.requestKey] = formData[currentValue.name]?.join(',') ?? ''
        } else {
          finalValue[currentValue.requestKey] = formData[currentValue.name]
        }

        return finalValue
      }, {})
    }
  }

  const performSeoUpdate = formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        getPageDetails()
        handleClose()
        toast.success('SEO Content updated successfully!', {
          position: 'top-center'
        })
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    putApiCall(UPDATE_HOMEPAGE(pageDetails?._id), generateRequestBody(formData), responseHandler)
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performSeoUpdate(formData)
    }
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({ values })

  useEffect(() => {
    if (open) {
      setFormFields(getFormFields(mode, role))
    }
  }, [open])

  return {
    commonEntitiesTranslation,

    loading,
    formFields,

    control,
    handleSubmit,
    errors,
    onSubmit
  }
}

export default useSeo
