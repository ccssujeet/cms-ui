import { getRuntimeEnv } from 'src/utils/runtimeEnv'

import { useEffect, useState } from "react";
import { DOWNLOAD_ERRORS_CVS, GET_ERRORS } from "src/services/http/EndPoints";
import { getApiCall } from "src/services/http/HttpClient";
import { MODULE } from "src/translations/constants";
import { useTranslation } from "src/translations/useTranslate";
import useDebounce from "src/utils/UseDebounce";
import { subDays } from 'date-fns'
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Tooltip } from "@mui/material";
import toast from "react-hot-toast";
import axios from "axios";

const useErrorLogsListing = () => {

    // States
    const [searchValue, setSearchValue] = useState('')
    const [errorLogsListResponse, setErrorLogsListResponse] = useState()
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

    const [startDateRange, setStartDateRange] = useState(subDays(new Date(), 30))
    const [endDateRange, setEndDateRange] = useState(new Date())
    const [searchDateFilter, setSearchDateFilter] = useState()

    const [device, setDevice] = useState('')
    const [httpStatusCode, setHttpStatusCode] = useState({})

    // Custom hooks
    const errorLogsTranslation = useTranslation(MODULE.errorLogs)
    const listingTranslation = errorLogsTranslation?.listing
    const debouncedSearch = useDebounce(searchValue, 1000)

    // Variables
    const columns = [
        {
            flex: 1,
            minWidth: 150,
            field: 'page_url',
            headerName: listingTranslation?.tableColumn?.pageUrl,
            renderCell: ({ row }) => {
                return <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Tooltip
                        title='Copy'
                        placement="top"
                        onClick={() => {
                            toast.dismiss()
                            toast.success('Copied to clipboard', { position: 'top-center' })
                            navigator.clipboard.writeText(row?.page_url)
                        }}
                    >
                        <Icon icon="openmoji:link" style={{ cursor: 'pointer', fontSize: '20px', marginRight: '10px' }} />
                    </Tooltip>
                    <Link target="_blank" href={row?.page_url}>{row?.page_url}</Link>
                </div>
            }
        },
        {
            flex: 1,
            minWidth: 200,
            field: 'requestHeader',
            headerName: listingTranslation?.tableColumn?.requestHeader,
            valueGetter: params => params.value
        },
        {
            flex: 1,
            minWidth: 200,
            field: 'device',
            headerName: listingTranslation?.tableColumn?.device,
            valueGetter: params => params.value
        },
        {
            flex: 0.5,
            minWidth: 200,
            field: 'err_code',
            headerName: listingTranslation?.tableColumn?.errorCode,
            valueGetter: params => {
                const value = params.value;

                return value?.startsWith('/') ? value.substring(1) : value;
            }
        },
        {
            flex: 1,
            type: 'dateTime',
            minWidth: 120,
            field: 'createdAt',
            headerName: listingTranslation?.tableColumn?.createdAt,
            valueGetter: params => new Date(params.value)
        },
    ]

    // Methods
    const downloadCsv = () => {
        const baseurl = getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL')
        
        const endpoint = DOWNLOAD_ERRORS_CVS(
            searchValue,
            device,
            httpStatusCode?.value,
            startDateRange?.toISOString()?.substring(0, 10),
            endDateRange?.toISOString()?.substring(0, 10),
            paginationModel?.page,
            paginationModel?.pageSize
        )
        window.open(baseurl + endpoint, '_blank')
    }

    const searchDateFilterHandler = () => {
        setSearchDateFilter(!searchDateFilter)
    }

    const handleSearch = value => {
        setSearchValue(value)
    }

    const handleOnChangeRange = dates => {
        const [start, end] = dates
        setStartDateRange(start)
        setEndDateRange(end)
    }

    const getErrorLogs = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                setErrorLogsListResponse(response.data)
            }
        }

        getApiCall(
            GET_ERRORS(
                searchValue,
                device,
                httpStatusCode?.value,
                startDateRange?.toISOString()?.substring(0, 10),
                endDateRange?.toISOString()?.substring(0, 10),
                paginationModel?.page,
                paginationModel?.pageSize
            ),
            responseHandler
        )
    }

    // Effects
    useEffect(() => {
        getErrorLogs()
    }, [paginationModel, debouncedSearch, device, httpStatusCode, searchDateFilter])

    return {
        columns,
        errorLogsListResponse,

        searchValue,
        setSearchValue,

        handleSearch,

        paginationModel,
        setPaginationModel,
        errorLogsTranslation,


        startDateRange,
        endDateRange,
        handleOnChangeRange,
        searchDateFilter,

        searchDateFilterHandler,

        setDevice,
        setHttpStatusCode,

        downloadCsv
    }
}

export default useErrorLogsListing;