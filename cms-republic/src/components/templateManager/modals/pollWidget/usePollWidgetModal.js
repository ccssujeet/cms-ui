import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { CREATE_PAGE_SECTION, GET_POLLS, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { WIDGET_TYPE, SAVE_MODE } from 'src/utils/Constants'
import { getFormFields } from './Constants'
import { successMsg } from 'src/helper/alert-message'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from '../../Constants'

const usePollWidgetModal = props => {
  // ** Props
  const { open, mode, handleClose, pollDetails, pageDetails, getPageDetails } = props

  // ** Custom Hooks
  const pollTranslation = useTranslation(MODULE.commonEntities)?.poll

  // ** States
  const [pollInfo, setPollInfo] = useState()
  const [polls, setPolls] = useState()
  const [formFields, setFormFields] = useState(getFormFields(mode, pollTranslation))

  // ** Variables
  const values = {
    [formFields.title.name]: pollInfo?.title ?? '',
    [formFields.subTitle.name]: pollInfo?.subTitle ?? '',
    [formFields.moreUrl.name]: pollInfo?.moreUrl ?? '',
    [formFields.sectionName.name]: pollInfo?.name ?? '',
    [formFields.template.name]: pollInfo?.template ?? '',
    [formFields.templateType.name]: pollInfo?.templateType ?? '',
    [formFields.mTemplateType.name]: pollInfo?.mTemplateType ?? '',
    [formFields.dGrid.name]: pollInfo?.dGrid ?? '',
    [formFields.mGrid.name]: pollInfo?.mGrid ?? '',
    [formFields.dDataCol.name]: pollInfo?.dDataCol ?? '',
    [formFields.mDataCol.name]: pollInfo?.mDataCol ?? '',
    [formFields.poll.name]: pollInfo?.pinPoll?._id ?? null
  }

  const generateRequestBody = formData => {


    const getId = () => {
      if (pollDetails?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: pollDetails?.parentWidgetId, groupId: pollDetails?._id ?? pollDetails?.id }
      } else {
        return { sectionId: pollDetails?._id ?? pollDetails?.id }
      }
    }


    return {
      ...getId(),
      widgetType: WIDGET_TYPE.POLL.type,
      title: formData?.[formFields.title.name] ?? '',
      subTitle: formData?.[formFields.subTitle.name] ?? '',
      moreUrl: formData?.[formFields.moreUrl.name],
      pinPoll: formData?.[formFields.poll.name] ?? null,
      ...commonFieldConfigRequestGenerator(formFields,formData) 
    }
  }

  const performPollSectionUpdate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleClose()
        getPageDetails()
      }
    }

    putApiCall(UPDATE_PAGE(pageDetails?._id, pollDetails?.parentWidgetType?.endpointKey, 'template'), generateRequestBody(formData), responseHandler)
  }

  const performPollSectionCreate = formData => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleClose()
        successMsg(response?.message)
        getPageDetails()
      }
    }

    postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, pollDetails?.updatePinGroup, 'template'), generateRequestBody(formData), responseHandler)
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.UPDATE) {
      performPollSectionUpdate(formData)
    } else if (mode === SAVE_MODE.CREATE) {
      performPollSectionCreate(formData)
    }
  }

  const getPolls = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setPolls(response?.data)
      }
    }
    getApiCall(GET_POLLS(), responseHandler)
  }

  useEffect(() => {
    if (pollDetails) {
      setPollInfo(pollDetails)
      commonFieldSetValues(formFields,pollDetails,setValue)
    }
  }, [polls])

  useEffect(() => {
    if (open) {
      setFormFields(getFormFields(mode, pollTranslation))
      getPolls()
    }
  }, [open])

  const {
    setValue,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({ values })

  return {
    control,
    handleSubmit,
    errors,

    onSubmit,

    polls,

    formFields,

    pollTranslation
  }
}

export default usePollWidgetModal
