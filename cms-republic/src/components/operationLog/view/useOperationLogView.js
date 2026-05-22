import { useRouter } from "next/router"
import { getApiCall } from "src/services/http/HttpClient"

const { useEffect, useState, useRef } = require("react")
const { GET_OPERATION_LOG } = require("src/services/http/EndPoints")


const useOperationLogView = () => {

    const router = useRouter()
    const moduleName = router.query.moduleName
    const { id, logid, slug: slugFromQuery } = router.query;
    const isReady = router.isReady

    const [logs, setLogs] = useState([])
    const [loading, setLoading] = useState(false)
    const [page, setPage] = useState(0)
    const [logId, setLogId] = useState(logid ?? '')
    const [globalSearch, setGlobalSearch] = useState('')
    const [slug, setSlug] = useState('')
    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)

    // Track if component is mounted to prevent state updates on unmounted components
    const isMounted = useRef(true)
    const initialLoadDone = useRef(false)

    useEffect(() => {
        return () => {
            isMounted.current = false
        }
    }, [])

    // Format date to YYYY-MM-DD in local timezone
    const formatDateToLocalString = (date) => {
        if (!date) return null
        const d = new Date(date)
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')

        return `${year}-${month}-${day}`
    }

    const getLogsDetails = () => {
        // Don't proceed if component is unmounted
        if (!isMounted.current) return

        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                // Check if component is still mounted before updating state
                if (isMounted.current) {
                    setLogs(response.data)
                    setLoading(false)
                }
            },
            onResponseFailed() {
                if (isMounted.current) {
                    setLoading(false)
                }
            },
            onResponseError() {
                if (isMounted.current) {
                    setLoading(false)
                }
            }
        }

        // Format dates to YYYY-MM-DD in local timezone
        const formattedStartDate = formatDateToLocalString(startDate)
        const formattedEndDate = formatDateToLocalString(endDate)

        getApiCall(GET_OPERATION_LOG({ 
            moduleName, 
            page, 
            size: 10, 
            logId, 
            search: globalSearch,
            startDate: formattedStartDate,
            endDate: formattedEndDate,
            slug
        }), responseHandler)

    }

    // Get logs with specific parameters (used for clearing filters)
    const getLogsWithParams = (params) => {
        if (!isMounted.current) return
        
        setLoading(true)
        
        const responseHandler = {
            onResponseSuccess(response) {
                if (isMounted.current) {
                    setLogs(response.data)
                    setLoading(false)
                }
            },
            onResponseFailed() {
                if (isMounted.current) {
                    setLoading(false)
                }
            },
            onResponseError() {
                if (isMounted.current) {
                    setLoading(false)
                }
            }
        }
        
        getApiCall(GET_OPERATION_LOG(params), responseHandler)
    }


    useEffect(() => {
        getLogsDetails()
    }, [page])

    // Effect to fetch logs when slug is present from URL query after router is ready
    useEffect(() => {
        if (isReady && slugFromQuery && !initialLoadDone.current) {
            initialLoadDone.current = true
            setSlug(slugFromQuery)
        }
    }, [isReady])

    // Effect to fetch logs when slug is set (either from URL or user input)
    useEffect(() => {
        if (slug && isMounted.current) {
            getLogsDetails()
        }
    }, [slug])

    const searchLogData = () => {
        setPage(0) // Reset to first page on new search
        getLogsDetails()
    }

    // Clear all filters and load whole data
    const clearFilters = () => {
        setLogId('')
        setGlobalSearch('')
        setSlug('')
        setStartDate(null)
        setEndDate(null)
        setPage(0)

        // Call API with empty parameters to reload full data
        getLogsWithParams({
            moduleName,
            page: 0,
            size: 10
        })
    }


    return {
        logs,
        loading,
        page,
        setPage,
        searchLogData,
        clearFilters,
        logId,
        setLogId,
        globalSearch,
        setGlobalSearch,
        slug,
        setSlug,
        startDate,
        setStartDate,
        endDate,
        setEndDate
    }

}

export default useOperationLogView
