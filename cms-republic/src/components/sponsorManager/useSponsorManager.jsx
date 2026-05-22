import { Icon } from "@iconify/react"
import { Stack } from "@mui/material"
import { useEffect, useState } from "react"
import { GET_SPONSORS } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"
import { MODULE } from "src/translations/constants"
import { useTranslation } from "src/translations/useTranslate"
import { SAVE_MODE } from "src/utils/Constants"
import useDebounce from "src/utils/UseDebounce"

const useSponsorManager = () => {

    // ** States
    const [saveMode, setSaveMode] = useState()
    const [loading, setLoading] = useState(false)
    const [searchValue, setSearchValue] = useState('')
    const [selectedSponsor, setSelectedSponsor] = useState()
    const [sponsorListResponse, setSponsorListResponse] = useState([])
    const [refreshSponsorList, setRefreshSponsorList] = useState(false)
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, pageNo: 1 })
    const debouncedSearch = useDebounce(searchValue, 1000)

    // ** Custom hook
    const sponsorManagerTranslation = useTranslation(MODULE.sponsorManager)

    // ** Variables
    const columns = [
        {
            flex: 1,
            minWidth: 200,
            field: 'title',
            headerName: sponsorManagerTranslation?.listing?.tableColumn?.title
        },
        {
            flex: 1,
            minWidth: 200,
            field: 'sponsoredList',
            headerName: sponsorManagerTranslation?.listing?.tableColumn?.sponsorsCount,
            renderCell: ({ row }) => {
                return row?.sponsoredList?.length ?? 0
            }
        },
        {
            flex: 1,
            type: 'dateTime',
            minWidth: 200,
            field: 'createdAt',
            headerName: sponsorManagerTranslation?.listing?.tableColumn?.createdAt,
            valueGetter: params => new Date(params.value)
        },
        {
            flex: 1,
            type: 'dateTime',
            minWidth: 200,
            field: 'updatedAt',
            headerName: sponsorManagerTranslation?.listing?.tableColumn?.updatedAt,
            valueGetter: params => new Date(params.value)
        },
        {
            flex: 1,
            minWidth: 200,
            field: 'status',
            headerName: sponsorManagerTranslation?.listing?.tableColumn?.status,
            renderCell: ({ row }) => {
                if (row.status) {
                    return <Icon icon='flat-color-icons:ok' fontSize={25} />
                }

                return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
            }
        },
        {
            flex: 1,
            type: 'actions',
            minWidth: 200,
            field: '_id',
            headerName: sponsorManagerTranslation?.listing?.tableColumn?.action,
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            setSelectedSponsor(params.row)
                            setSaveMode(SAVE_MODE.UPDATE)
                        }}
                        cursor={'pointer'}
                        icon={'line-md:edit-twotone'}
                        fontSize={25}
                        padding={10}
                    />
                </Stack>
            ]
        }
    ]

    // ** Methods
    const getSponsors = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setSponsorListResponse(response)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        getApiCall(GET_SPONSORS(paginationModel?.pageNo, paginationModel?.pageSize, searchValue), responseHandler)
    }

    // ** UseEffect
    useEffect(() => {
        if (refreshSponsorList) {
            getSponsors()
            setRefreshSponsorList(false)
        }
    }, [refreshSponsorList])

    useEffect(() => {
        getSponsors()
    }, [debouncedSearch, paginationModel])

    return {
        loading,

        columns,

        sponsorManagerTranslation,

        selectedSponsor,
        setSelectedSponsor,

        saveMode,
        setSaveMode,

        refreshSponsorList,
        setRefreshSponsorList,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        sponsorListResponse,
        setSponsorListResponse
    }
}

export default useSponsorManager