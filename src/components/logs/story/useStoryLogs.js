import { useEffect, useRef, useState } from "react"
import { STORY_LOGS } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"
import { MODULE } from "src/translations/constants"
import { useTranslation } from "src/translations/useTranslate"

const useStoryLogs = () => {

    // ** States
    const [storyLogsResponse, setStoryLogsResponse] = useState()
    const [searchValue, setSearchValue] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('Search by slug name to find your story logs!')
    const [page, setPage] = useState(0)



    const firstRender = useRef(false)

    // ** Custom hooks
    const storyLogTranslation = useTranslation(MODULE.storyLogs)

    // ** Methods
    const getStoryLogs = () => {
        setLoading(true)
        setMessage('Please wait, while we are fetching the logs...')
        
        const responseHandler = {
            onResponseSuccess(response) {
                setStoryLogsResponse(response?.data)
                setLoading(false)
            },
            onResponseFailed() {
                setMessage('Logs Not Found!')
                setLoading(false)
            },
            onResponseError() {
                setMessage('Logs Not Found!')
                setLoading(false)
            }
        }

        getApiCall(STORY_LOGS({
            completeSlug: searchValue,
            page: page,
            size: 10
        }), responseHandler)
    }

    // ** Hooks
    useEffect(() => {
        if (!searchValue) {
            setMessage('Search by slug name to find your story logs!')
            setStoryLogsResponse()

            return
        }
        if (firstRender?.current) {
            firstRender.current = false
            
            return
        }
        getStoryLogs()
    }, [searchValue, page])

    return {
        loading,
        message,

        storyLogTranslation,

        storyLogsResponse,

        searchValue,
        setSearchValue,

        setPage
    }
}

export default useStoryLogs