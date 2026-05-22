import { useEffect, useRef, useState } from 'react'
import { generatePinEmbedJson, getFormFields } from './Constants'
import { useForm } from 'react-hook-form'
import { isNonEmptyArray } from 'src/utils'
import { SAVE_MODE } from 'src/utils/Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CREATE_PAGE_SECTION, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const usePinEmbedWidgetModal = props => {
  // ** Props
  const { open, mode, pinEmbedDetails, handleClose, pageDetails, getPageDetails } = props

  // ** Custom Hooks
  const pinEmbedTranslation = useTranslation(MODULE.commonEntities)?.pinEmbed

  // ** States
  const [scrollToEnd, setScrollToEnd] = useState(false)
  const [formFields, setFormFields] = useState(getFormFields(mode, [], pinEmbedTranslation))
  const ref = useRef(null)

  // ** Variables
  const defaultValues = {
    title: ''
  }

  // ** Methods
  const scrollToBottom = () => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const addPinEmbedHandler = () => {
    if (!formFields?.pinEmbedInfo) {
      return
    }
    const pinEmbedInfo = [...formFields?.pinEmbedInfo]
    pinEmbedInfo?.push(
      generatePinEmbedJson({
        embed: undefined
      })
    )
    setFormFields(prevValue => ({
      ...prevValue,
      pinEmbedInfo: pinEmbedInfo
    }))

    setScrollToEnd(!scrollToEnd)
  }

  const removePinEmbedHandler = removedPinEmbedInfo => {
    setFormFields({
      ...formFields,
      pinEmbedInfo: formFields?.pinEmbedInfo?.filter(eachItem => eachItem.id !== removedPinEmbedInfo.id)
    })
  }

  const updatePinEmbedFormFields = (value, pinEmbedInfoIndex, fieldIndex) => {
    if (fieldIndex === undefined) {
      // Update image
      formFields.pinEmbedInfo[pinEmbedInfoIndex] = {
        ...formFields.pinEmbedInfo[pinEmbedInfoIndex],
        value: value
      }
      setFormFields({ ...formFields })
    } else {
      // Update Fields
      formFields.pinEmbedInfo[pinEmbedInfoIndex].fields[fieldIndex] = {
        ...formFields.pinEmbedInfo[pinEmbedInfoIndex].fields[fieldIndex],
        value: value
      }
      setFormFields({ ...formFields })
    }
  }

  const resetFormFieldsCloseModal = () => {
    reset()
    handleClose()
  }

  const generateRequestBody = formData => {
    const generatePinEmbedInfoRequest = () => {
      return formFields?.pinEmbedInfo?.map((eachItem, index) => {
        return eachItem?.fields?.reduce((finalFieldValue, currentFieldValue) => {
          finalFieldValue[currentFieldValue.key] = currentFieldValue.value

          return finalFieldValue
        }, {})
      })
    }

    const getId = () => {
      if (pinEmbedDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: pinEmbedDetails?.parentWidgetId, groupId: pinEmbedDetails?._id ?? pinEmbedDetails?.id }
      } else {
        return { sectionId: pinEmbedDetails?._id ?? pinEmbedDetails?.id }
      }
    }

    return {
      ...getId(),
      [formFields?.title?.name]: formData[formFields?.title?.name],

      info: generatePinEmbedInfoRequest(),

      // Common fields
      ...commonFieldConfigRequestGenerator(formFields,formData),
      [formFields?.widgetType?.name]: pinEmbedDetails?.widgetType?.type
    }
  }

  const performUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetFormFieldsCloseModal()
        getPageDetails()
      }
    }

    putApiCall(UPDATE_PAGE(pageDetails?._id, pinEmbedDetails?.parentWidgetType?.endpointKey,'template'), generateRequestBody(formData), responseHandler)
  }

  const performCreate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetFormFieldsCloseModal()
        getPageDetails()
      }
    }
    postApiCall(CREATE_PAGE_SECTION(pageDetails?._id,pinEmbedDetails?.updatePinGroup,'template'), generateRequestBody(formData), responseHandler)
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performCreate(formData)
    }
  }

  const setInitialValues = details => {
    //API object

    setValue(formFields.title.name, details?.title)

    if (isNonEmptyArray(details?.info)) {
      const updatedPinEmbedInfo = details?.info?.map(eachInfo => {
        return generatePinEmbedJson({
          embed: eachInfo?.embedded_code
        })
      })

      // Set values into form
      updatedPinEmbedInfo?.forEach((eachinfo, index) => {
        eachinfo?.fields?.forEach(eachFieldInfo => {
          setValue(`${eachFieldInfo.name}${index}`, details?.info?.[index]?.[eachFieldInfo.key])
        })
      }, {})

      setFormFields(getFormFields(mode, updatedPinEmbedInfo, pinEmbedTranslation))
    } else {
      const pinEmbedInfo = Array.from(Array(1)).map(() => {
        return generatePinEmbedJson({
          embed: ''
        })
      })

      setFormFields(getFormFields(mode, pinEmbedInfo, pinEmbedTranslation))
    }
    if (pinEmbedDetails) {

      setValue(formFields?.widgetType?.name, pinEmbedDetails?.widgetType?.type)

      commonFieldSetValues(formFields,pinEmbedDetails,setValue)

    }
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm({
    defaultValues
  })

  useEffect(() => {
    if (open && pinEmbedDetails) {
      setInitialValues(pinEmbedDetails)
    }
  }, [open])

  useEffect(() => {
    scrollToBottom()
  }, [scrollToEnd])

  return {
    formFields,
    ref,

    control,
    handleSubmit,
    onSubmit,
    errors,

    scrollToBottom,

    addPinEmbedHandler,
    removePinEmbedHandler,
    updatePinEmbedFormFields,

    resetFormFieldsCloseModal,

    pinEmbedTranslation
  }
}

export default usePinEmbedWidgetModal
