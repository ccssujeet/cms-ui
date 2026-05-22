import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { CREATE_MENU, GET_MENU, UPDATE_MENU } from "src/services/http/EndPoints"
import { getApiCall, postApiCall, putApiCall } from "src/services/http/HttpClient"
import { isNonEmptyObject } from "src/utils"

const useMenuManagerModal = (props) => {

    // ** Props
    const { selectedMenu, onClose = () => { }, setRefreshMenuList } = props

    // ** States
    const [selectedMenuResponse, setSelectedMenuResponse] = useState()
    const [loading, setLoading] = useState(false)

    // ** Variables
    const defaultValues = {
        frontend_name: '',
        redirectType: '',
        completeSlug: '',
        status: true,
        isDeleted: false,
        badge: '',
        icon: '',
        target: false
    }

    // ** Methods
    const onModalClose = () => {
        setSelectedMenuResponse(undefined)
        reset()
        onClose()
        setLoading(false)
    }

    const createMenu = (formData) => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                onModalClose()
                toast.success("Menu successfully created")
                setRefreshMenuList(prev => !prev)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        postApiCall(CREATE_MENU, formData, responseHandler)
    }

    const updateMenu = (formData) => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                onModalClose()
                toast.success("Menu successfully updated")
                setRefreshMenuList(prev => !prev)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        putApiCall(UPDATE_MENU(selectedMenu?._id), formData, responseHandler)
    }

    const getSelectedMenuInfoAndUpdateState = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setSelectedMenuResponse(response?.data)
                setLoading(false)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        getApiCall(GET_MENU(selectedMenu?._id), responseHandler)
    }

    // ** Hooks
    useEffect(() => {
        if (isNonEmptyObject(selectedMenu)) {
            getSelectedMenuInfoAndUpdateState()
        }

    }, [selectedMenu])

    useEffect(() => {
        if (selectedMenuResponse?._id) {
            setValue("frontend_name", selectedMenuResponse?.frontend_name)
            setValue("redirectType", selectedMenuResponse?.redirectType)
            setValue("completeSlug", selectedMenuResponse?.completeSlug)
            setValue("status", selectedMenuResponse?.status)
            setValue("target", selectedMenuResponse?.target)
            setValue("isDeleted", selectedMenuResponse?.isDeleted)
            setValue("icon", selectedMenuResponse?.icon)
            setValue("badge", selectedMenuResponse?.badge)
        }
    }, [selectedMenuResponse])

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
        setValue,
        watch,
    } = useForm({ defaultValues })

    return {
        loading,
        selectedMenuResponse,

        onModalClose,

        createMenu,
        updateMenu,

        control,
        handleSubmit,
        reset,
        errors,
        setValue,
        watch
    }
}

export default useMenuManagerModal