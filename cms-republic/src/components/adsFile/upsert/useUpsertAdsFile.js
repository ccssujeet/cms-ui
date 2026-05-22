import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
    UPSERT_ADS_FILE
} from 'src/services/http/EndPoints'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { SAVE_MODE } from 'src/utils/Constants'
import { formFields } from './Constants'
import { PATH } from 'src/router/Path'

const useUpsertAdsFile = props => {
    // ** Props
    const { mode } = props

    const router = useRouter()
    const { id } = router.query

    // ** States
    const [loading, setLoading] = useState(false)
    const [adsFileData, setAdsFileData] = useState()


    // ** Custom hooks
    const translation = useTranslation(MODULE.adsFile)

    // ** Variables
    const formValues = {
        [formFields?.name?.name]: '',
        [formFields?.content?.name]: '',
    }

    const goBack = () => {
        router.replace(PATH.ADS_FILE)
    }

    const resetValues = () => {
        reset(() => formValues)
        setLoading(false)
    }


    const getRequestBody = formData => {
        return {
            name: formData?.[formFields?.name?.name] ?? '',
            content: formData?.[formFields?.content?.name] ?? '',
        }
    }

    const createAdsFile = formData => {
          setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                toast.success('File Created Successfully', {
                    position: 'top-center'
                })
                goBack()
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        postApiCall(UPSERT_ADS_FILE('add'), getRequestBody(formData), responseHandler)
    }

    const updateAdsFile = formData => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                toast.success(response?.message ?? 'Updated Successfully', {
                    position: 'top-center'
                })
                goBack()
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)

            }
        }

        putApiCall(UPSERT_ADS_FILE(adsFileData?._id), getRequestBody(formData), responseHandler)
    }

    const handleSaveAdsFile = formData => {
        if (mode === SAVE_MODE.CREATE) {
            createAdsFile(formData)
        } else if (mode === SAVE_MODE.UPDATE) {
            updateAdsFile(formData)
        }
    }

    const setInitialValues = details => {
        // Setting form fields value
        setValue(formFields?.name.name, details?.name ?? '')
        setValue(formFields?.content.name, details?.content ?? '')

    }

    const getPageDetails = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setAdsFileData(response?.data)
                setInitialValues(response?.data)
                setLoading(false)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }
        getApiCall(UPSERT_ADS_FILE(id), responseHandler)
    }

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
        setValue,
    } = useForm({ values: formValues })

    // Hooks
    useEffect(() => {
        if (id) {
            getPageDetails()
        }
    }, [id])

    return {
        control,
        errors,
        handleSubmit,
        resetValues,
        setValue,
        watch,

        handleSaveAdsFile,

        loading,

        translation
    }
}

export default useUpsertAdsFile
