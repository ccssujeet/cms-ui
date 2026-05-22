import { useState, useEffect, useRef } from 'react'
import { generateQuoteJson, getFormFields } from './Constants'
import { useForm } from 'react-hook-form'
import { isNonEmptyArray } from 'src/utils'
import { SAVE_MODE } from 'src/utils/Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CREATE_PAGE_SECTION, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const useQuoteWidgetModal = props => {
  // ** Props
  const { open, mode, quoteDetails, handleClose, pageDetails, getPageDetails } = props

  // ** Custom Hooks
  const pinQuoteTranslation = useTranslation(MODULE.commonEntities)?.pinQuote

  // ** States
  const [scrollToEnd, setScrollToEnd] = useState(false)
  const [formFields, setFormFields] = useState(getFormFields(mode, [], pinQuoteTranslation))
  const ref = useRef(null)

  // ** Variables
  const defaultValues = {
    title: '',
    subTitle: ''
  }

  // ** Methods
  const scrollToBottom = () => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const addQuoteHandler = () => {
    if (!formFields?.quotesInfo) {
      return
    }
    const quotesInfo = [...formFields?.quotesInfo]
    quotesInfo?.push(
      generateQuoteJson({
        quote: undefined,
        author: undefined,
        location: undefined,
        url: undefined,
        translation: pinQuoteTranslation
      })
    )
    setFormFields(prevValue => ({
      ...prevValue,
      quotesInfo: quotesInfo
    }))

    setScrollToEnd(!scrollToEnd)
  }

  const removeQuoteHandler = removedQuoteInfo => {
    setFormFields({
      ...formFields,
      quotesInfo: formFields?.quotesInfo?.filter(eachItem => eachItem.id !== removedQuoteInfo.id)
    })
  }

  const updateQuoteFormFields = (value, quoteInfoIndex, fieldIndex) => {
    if (fieldIndex === undefined) {
      // Update image
      formFields.quotesInfo[quoteInfoIndex] = {
        ...formFields.quotesInfo[quoteInfoIndex],
        value: value
      }
      setFormFields({ ...formFields })
    } else {
      // Update Fields
      formFields.quotesInfo[quoteInfoIndex].fields[fieldIndex] = {
        ...formFields.quotesInfo[quoteInfoIndex].fields[fieldIndex],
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
    const generateQuoteInfoRequest = () => {
      return formFields?.quotesInfo?.map((eachQuote, index) => {
        return eachQuote?.fields?.reduce((finalFieldValue, currentFieldValue) => {
          finalFieldValue[currentFieldValue.key] = currentFieldValue.value

          return finalFieldValue
        }, {})
      })
    }

    const getId = () => {
      if (quoteDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: quoteDetails?.parentWidgetId, groupId: quoteDetails?._id ?? quoteDetails?.id }
      } else {
        return { sectionId: quoteDetails?._id ?? quoteDetails?.id }
      }
    }

    return {
      ...getId(),

      [formFields?.title?.name]: formData[formFields?.title?.name],
      [formFields?.subTitle?.name]: formData[formFields?.subTitle?.name],

      commentInfo: generateQuoteInfoRequest(),

      // Common fields
      ...commonFieldConfigRequestGenerator(formFields,formData),


      [formFields?.widgetType?.name]: quoteDetails?.widgetType?.type
    }
  }

  const performUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetFormFieldsCloseModal()
        getPageDetails()
      }
    }

    putApiCall(UPDATE_PAGE(pageDetails?._id, quoteDetails?.parentWidgetType?.endpointKey, 'template'), generateRequestBody(formData), responseHandler)
  }

  const performCreate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetFormFieldsCloseModal()
        getPageDetails()
      }
    }
    postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, quoteDetails?.updatePinGroup, 'template'), generateRequestBody(formData), responseHandler)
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
    setValue(formFields.subTitle.name, details?.subTitle)

    if (isNonEmptyArray(details?.commentInfo)) {
      const updatedQuoteInfo = details?.commentInfo?.map(eachInfo => {
        return generateQuoteJson({
          quote: eachInfo?.comment,
          author: eachInfo?.comment_by,
          location: eachInfo?.location,
          url: eachInfo?.url,
          translation: pinQuoteTranslation
        })
      })

      updatedQuoteInfo?.forEach((eachinfo, index) => {
        eachinfo?.fields?.forEach(eachFieldInfo => {
          setValue(`${eachFieldInfo.name}${index}`, details?.commentInfo?.[index]?.[eachFieldInfo.key])
        })
      }, {})

      setFormFields(getFormFields(mode, updatedQuoteInfo, pinQuoteTranslation))
    } else {
      const quoteInfo = Array.from(Array(1)).map(() => {
        return generateQuoteJson({
          quote: '',
          author: '',
          location: '',
          url: '',
          translation: pinQuoteTranslation
        })
      })

      setFormFields(getFormFields(mode, quoteInfo, pinQuoteTranslation))
    }
    if (quoteDetails) {
      // setValue(formFields?.template?.name, quoteDetails?.template)
      // setValue(formFields?.templateType?.name, quoteDetails?.templateType)
      // setValue(formFields?.mTemplateType?.name, quoteDetails?.mTemplateType)
      // setValue(formFields?.dGrid?.name, quoteDetails?.dGrid)
      // setValue(formFields?.mGrid?.name, quoteDetails?.mGrid)
      // setValue(formFields?.dDataCol?.name, quoteDetails?.dDataCol)
      // setValue(formFields?.mDataCol?.name, quoteDetails?.mDataCol)
      // setValue(formFields?.sectionName?.name, quoteDetails?.name)
      commonFieldSetValues(formFields,quoteDetails,setValue)

      setValue(formFields?.widgetType?.name, quoteDetails?.widgetType?.type)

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
    if (open && quoteDetails) {
      setInitialValues(quoteDetails)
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

    addQuoteHandler,
    removeQuoteHandler,
    updateQuoteFormFields,

    resetFormFieldsCloseModal,

    pinQuoteTranslation
  }
}

export default useQuoteWidgetModal
