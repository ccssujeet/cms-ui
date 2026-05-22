import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
    STATIC_PAGES,
    UPSERT_STATIC_PAGE
} from 'src/services/http/EndPoints'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { SAVE_MODE } from 'src/utils/Constants'
import { formFields } from './Constants'
import { PATH } from 'src/router/Path'

const useUpsertStaticPage = props => {
    // ** Props
    const { mode } = props

    const router = useRouter()
    const { staticpageId } = router.query

    // ** States
    const [loading, setLoading] = useState(false)
    const [staticPageData, setStaticPageData] = useState()
    const [editorDescription, setEditorDescription] = useState(staticPageData?.description ?? '')

    // ** Custom hooks
    const staticPageTranslation = useTranslation(MODULE.staticPages)

    // ** Variables
    const formValues = {
        [formFields?.title?.name]: '',
        [formFields?.slug?.name]: '',
        [formFields?.enable?.name]: true,
        [formFields?.description?.name]: '',
        meta_title: '',
        meta_keywords: [],
        meta_description: '',

    }

    const goBack = () => {
        router.replace(PATH.STATIC_PAGE_LIST)
    }

    const resetValues = () => {
        reset(() => formValues)
        setEditorDescription('')
        setLoading(false)
    }


    const getRequestBody = formData => {
        return {
            title: formData?.[formFields?.title?.name] ?? '',
            slug: formData?.[formFields?.slug?.name] ?? '',
            description: editorDescription,
            meta_title: formData.meta_title,
            meta_description: formData.meta_description,
            meta_keywords: formData.meta_keywords,
            enable: formData?.[formFields?.enable?.name]
        }
    }

    const createStaticPage = formData => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                toast.success('Page Created Successfully', {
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

        postApiCall(STATIC_PAGES, getRequestBody(formData), responseHandler)
    }

    const updateStaticPage = formData => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                toast.success(response?.message ?? 'Page Updated Successfully', {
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

        putApiCall(UPSERT_STATIC_PAGE(staticPageData?._id), getRequestBody(formData), responseHandler)
    }

    const handleSaveStaticPage = formData => {
        if (mode === SAVE_MODE.CREATE) {
            createStaticPage(formData)
        } else if (mode === SAVE_MODE.UPDATE) {
            updateStaticPage(formData)
        }
    }

    const setInitialValues = staticPageDetails => {
        // Setting form fields value
        setValue(formFields?.title.name, staticPageDetails?.title ?? '')
        setValue(formFields?.slug.name, staticPageDetails?.slug ?? '')
        setValue(formFields?.enable.name, staticPageDetails?.enable ?? false)
        setValue(formFields?.description?.name, staticPageDetails?.description ?? '')
        setValue('meta_title', staticPageDetails?.meta_title ?? '')
        setValue('meta_description', staticPageDetails?.meta_description ?? '')
        setValue('meta_keywords', staticPageDetails?.meta_keywords ?? [])
    }

    const getPageDetails = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setStaticPageData(response?.data)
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
        getApiCall(UPSERT_STATIC_PAGE(staticpageId), responseHandler)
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
        if (staticpageId) {
            getPageDetails()
        }
    }, [staticpageId])

    return {
        control,
        errors,
        handleSubmit,
        resetValues,
        setValue,
        watch,

        handleSaveStaticPage,

        loading,

        staticPageTranslation,

        setEditorDescription
    }
}

export default useUpsertStaticPage
