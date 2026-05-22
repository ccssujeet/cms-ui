import { Icon } from "@iconify/react"
import { Stack, Typography } from "@mui/material"
import { useConfirm } from "material-ui-confirm"
import { useEffect, useState } from "react"
import { DELETE_HELP_CENTER_QnA, GET_HELP_CENTER_QnAs } from "src/services/http/EndPoints"
import { deleteApiCall, getApiCall } from "src/services/http/HttpClient"
import { getTextFromHtml } from "src/utils"
import { SAVE_MODE } from "src/utils/Constants"
import useDebounce from "src/utils/UseDebounce"

const useHelpCenterManager = () => {

    // ** States
    const [mode, setMode] = useState()
    const [searchValue, setSearchValue] = useState('')
    const [selectedQnA, setSelectedQnA] = useState()
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
    const [QnAs, setQnAs] = useState()
    const [loading, setLoading] = useState(false)
    const debouncedSearch = useDebounce(searchValue, 1000)

    // ** Custom hooks
    const confirm = useConfirm()

    // ** Variables
    const columns = [
        {
            flex: 1,
            field: 'question',
            headerName: 'Question',
            valueGetter: params => params?.value
        },
        {
            flex: 1,
            field: 'answer',
            headerName: 'Answer',
            valueGetter: params => getTextFromHtml(params?.value)
        },
        {
            flex: 1,
            type: 'actions',
            headerName: 'Actions',
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            setSelectedQnA(params?.row)
                            setMode(SAVE_MODE.UPDATE)
                        }}
                        cursor={'pointer'}
                        icon={'line-md:edit-twotone'}
                        fontSize={25}
                        padding={10}
                    />

                    <Icon
                        onClick={() => {
                            confirmDeleteActionHandler(params?.row)
                        }}
                        cursor={'pointer'}
                        icon={'ic:twotone-delete'}
                        fontSize={25}
                        padding={10}
                    />
                </Stack>
            ]
        }
    ]

    // ** Methods

    const confirmDeleteActionHandler = QnAInfo => {
        confirm({
            description: (
                <Typography variant='subtitle1'>
                    {`This action will delete (${QnAInfo?.question || ''}) question permanently.`}{' '}
                </Typography>
            )
        })
            .then(() => {
                deleteQnA(QnAInfo)
            })
            .catch(() => { })
    }


    const getQnAs = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setQnAs(response?.data ?? [])
                setLoading(false)
            },
            onResponseFailed(error) {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        getApiCall(GET_HELP_CENTER_QnAs(searchValue, paginationModel.page, paginationModel.pageSize), responseHandler)
    }

    const deleteQnA = QnAInfo => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess() {
                getQnAs()
                setLoading(false)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        deleteApiCall(DELETE_HELP_CENTER_QnA(QnAInfo?._id), responseHandler)
    }

    // ** Hooks
    useEffect(() => {
        getQnAs()
    }, [debouncedSearch, paginationModel])

    return {
        loading,
        QnAs,

        columns,

        mode,
        setMode,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        selectedQnA,
        setSelectedQnA,

        getQnAs
    }
}

export default useHelpCenterManager