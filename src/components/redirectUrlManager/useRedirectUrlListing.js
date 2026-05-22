import { Icon } from "@iconify/react"
import { Stack, Typography } from "@mui/material"
import { useConfirm } from "material-ui-confirm"
import { useEffect, useState } from "react"
import {  DELETE_REDIRECT_URL, GET_REDIRECT_URLS } from "src/services/http/EndPoints"
import { deleteApiCall, getApiCall } from "src/services/http/HttpClient"
import { getTextFromHtml } from "src/utils"
import { SAVE_MODE } from "src/utils/Constants"
import useDebounce from "src/utils/UseDebounce"

const useRedirectUrlListing = () => {

    // ** States
    const [mode, setMode] = useState()
    const [searchValue, setSearchValue] = useState('')
    const [redirectingList, setRedirectingList] = useState()
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
    const [loading, setLoading] = useState(false)
    const debouncedSearch = useDebounce(searchValue, 1000)
    const [selectedRedirectUrl, setSelectedRedirectUrl] = useState()


    // ** Custom hooks
    const confirm = useConfirm()

    // ** Variables
    const columns = [
        {
            flex: 1,
            minWidth: 200,
            field: 'srcUrl',
            headerName: 'Src Url',
            valueGetter: params => getTextFromHtml(params.value)
        },
        {
            flex: 1,
            minWidth: 200,
            field: 'targetUrl',
            headerName: 'Target Url',
            valueGetter: params => getTextFromHtml(params.value)
        },
        {
            flex: 1,
            minWidth: 200,
            field: 'statusCode',
            headerName:'Status Code',
            valueGetter: params => getTextFromHtml(params.value)
        },
        {
            flex: 0.7,
            type: 'dateTime',
            minWidth: 120,
            field: 'createdAt',
            headerName: 'Created At',
            valueGetter: params => new Date(params.value)
        },
        {
            flex: 1,
            type: 'actions',
            headerName: 'Actions',
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon

                        onClick={() => {
                            setSelectedRedirectUrl(params?.row)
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

    const confirmDeleteActionHandler = RedirectUrlInfo => {
        confirm({
            description: (
                <Typography variant='subtitle1'>
                    {`This action will delete this redirect url permanently.`}{' '}
                </Typography>
            )
        })
            .then(() => {
                deleteRedirectUrl(RedirectUrlInfo)
            })
            .catch(() => { })
    }


    const getRedirectingUrls = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setRedirectingList(response.data)
                setLoading(false)
            },
            onResponseFailed(error) {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        getApiCall(GET_REDIRECT_URLS(searchValue, paginationModel.page, paginationModel.pageSize), responseHandler)
    }

    const deleteRedirectUrl = RedirectUrlInfo => {
        setLoading(true);
    
        const responseHandler = {
            onResponseSuccess() {
                // Remove the deleted item from redirectingList directly
                setRedirectingList(prevList => ({
                    ...prevList,
                    data: prevList.data.filter(item => item._id !== RedirectUrlInfo._id),
                }));
                setLoading(false);
            },
            onResponseFailed() {
                setLoading(false);
            },
            onResponseError() {
                setLoading(false);
            },
        };
    
        deleteApiCall(DELETE_REDIRECT_URL(RedirectUrlInfo?._id), responseHandler);
    };
    

    // ** Hooks
    useEffect(() => {
        getRedirectingUrls()
     }, [paginationModel, debouncedSearch])

    return {
        loading,

        columns,

        mode,
        setMode,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        redirectingList,
        setRedirectingList,

        setSelectedRedirectUrl,
        selectedRedirectUrl,


        getRedirectingUrls
    }
}

export default useRedirectUrlListing