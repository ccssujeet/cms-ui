import { DOMAINE_CREATION_STEP, DOMAIN_STEP, SAVE_MODE, domainFormField } from '../../utils/Constants'
import { useForm, Controller } from 'react-hook-form'
import { MODULE } from 'src/translations/constants'
import { UPSERT_DOMAIN } from 'src/services/http/EndPoints'
import { useState } from 'react'


const useDomainTab = props => {
  // ** Props

  const { domainTranslate, setPage, domainFormDetails, setDomainFormDetails, createOrUpdateDomain } =
    props

  let { saveMode } = props

  // ** Variables
  const defaultValues = {
    domainName: domainFormDetails?.domainName ?? '',
    name: domainFormDetails?.name ?? '',
    language: domainFormDetails?.language ?? '',
    prefix: domainFormDetails?.prefix ?? '',
    siteLogo: domainFormDetails?.siteLogo ?? null,
    siteIcon: domainFormDetails?.siteIcon ?? null,
    textColor: domainFormDetails?.textColor ?? null,
    bgColor: domainFormDetails?.bgColor ?? null,
    footerBgColor: domainFormDetails?.footerBgColor ?? null,
    footerTextColor: domainFormDetails?.footerTextColor ?? null,
    navBarTextColor: domainFormDetails?.navBarTextColor ?? '',
    navBarBgColor: domainFormDetails?.navBarBgColor ?? '',
    facebookPageId: domainFormDetails?.facebookPageId ?? '',
    facebookAccessToken: domainFormDetails?.facebookAccessToken ?? '',
    gaCode: domainFormDetails?.gaCode ?? null,

  }

  const domainTabConfig = domainFormField[DOMAIN_STEP.DOMAIN]

  // ** States
  const [loading, setLoading] = useState(false)

  // ** Hooks
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch,
    getValues
  } = useForm({ defaultValues, mode: 'onChange' })

  const actionsTranslation = domainTranslate?.[MODULE.domain]?.action
  const sectionTranslation = domainTranslate?.[MODULE.domain]?.upsert?.section

  const nextPage = formData => {
    createOrupdateDomainDetailsAndContinue(formData)
  }

  const createOrupdateDomainDetailsAndContinue = async formData => {
    
    setLoading(true)
    
    const responseHandler = {
      onResponseSuccess(response) {
        if (response.status) {
          setDomainFormDetails((prevState) => {
            return { ...response?.data, ...prevState }
          })
          saveMode = SAVE_MODE.UPDATE
          setPage(DOMAINE_CREATION_STEP.SECOND)
        }
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    const requestBody = formData
    createOrUpdateDomain({
      endpoint: domainFormDetails?._id ? UPSERT_DOMAIN(domainFormDetails?._id) : UPSERT_DOMAIN('step1'),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading,
      customSaveMode: saveMode
    })
  }

  return {
    control,
    errors,
    nextPage,
    actionsTranslation,
    sectionTranslation,
    loading,
    handleSubmit,
    domainTabConfig,
    setPage,
    saveMode,
    setValue
  }
}

export default useDomainTab
