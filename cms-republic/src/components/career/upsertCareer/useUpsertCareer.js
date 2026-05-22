import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { PATH } from "src/router/Path"
import { CREATE_CAREER, GET_CAREERS, UPDATE_CAREER } from "src/services/http/EndPoints"
import { getApiCall, postApiCall, putApiCall } from "src/services/http/HttpClient"
import { SAVE_MODE } from "src/utils/Constants"

const useUpsertCareer = (props) => {

    // ** Props
    const { saveMode } = props

    // ** States
    const [loading, setLoading] = useState(false)
    const [careers, setCareers] = useState([])

    // ** Predefined Hooks
    const router = useRouter()

    // ** Variables
    const careerId = router?.query?.careerId

    const defaultValues = {
        type: careers?.data?.type || "",
        channel: careers?.data?.channel || "",
        designation: careers?.data?.designation || "",
        state: careers?.data?.state || "",
        city: careers?.data?.city || "",
        experience: careers?.data?.experience || 0,
        department: careers?.data?.department || "",
        jd: careers?.data?.jd || "",
        role_responsibility: careers?.data?.role_responsibility || "",
        skills: careers?.data?.skills || "",
        is_deleted: false,
        required_position: careers?.data?.required_position || 1,
        require_consent: careers?.data?.require_consent || false,
        expiry_date: careers?.data?.expiry_date || "",
        is_disabled: false,
    }


    // ** Methods
    const upsertCareer = () => {

        const requestBody = {
            type: getValues("type"),
            channel: getValues("channel"),
            designation: getValues("designation"),
            state: getValues("state"),
            city: getValues("city"),
            experience: getValues("experience"),
            department: getValues("department"),
            jd: getValues("jd"),
            role_responsibility: getValues("role_responsibility"),
            skills: getValues("skills"),
            is_deleted: getValues("is_deleted"),
            required_position: getValues("required_position"),
            require_consent: getValues("require_consent"),
            expiry_date: getValues("expiry_date"),
            is_disabled: getValues("is_disabled"),
            is_active: !getValues("is_disabled"),
        }


        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                toast.success(`Career ${saveMode?.display}d Successfully`, {
                    position: 'top-center'
                })
                router.push(PATH.CAREER)
            },
            onResponseFailed(error) {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        if (saveMode === SAVE_MODE.UPDATE) {
            putApiCall(UPDATE_CAREER(careerId), requestBody, responseHandler)
        } else if (saveMode === SAVE_MODE.CREATE) {
            postApiCall(CREATE_CAREER, requestBody, responseHandler)
        }
    }

    const getCareers = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setCareers(response?.data)
            },
            onResponseFailed(error) {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        getApiCall(GET_CAREERS(careerId), responseHandler)
    }

    const {
        control,
        handleSubmit,
        setValue,
        getValues,
        watch,
        reset,
        formState: { errors }
    } = useForm({
        values: defaultValues
    })

    // ** Effects

    useEffect(() => {
        getCareers()
    }, [])


    return {
        loading,

        control,
        handleSubmit,
        setValue,
        getValues,
        watch,
        reset,
        errors,

        upsertCareer
    }
}

export default useUpsertCareer
