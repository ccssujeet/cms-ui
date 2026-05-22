import { useState, useEffect, useCallback } from "react"
import { GET_CAREER_LOGS, SEARCH_CAREER_LOGS, FILTER_CAREER_LOGS } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"
import { Icon } from "@iconify/react"
import { IconButton } from "@mui/material"

const useCareerLogs = () => {

    // ** States

    const [loading, setLoading] = useState(false)
    const [logs, setLogs] = useState([])
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedLogData, setSelectedLogData] = useState(null)

    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10
    })

    // ** Search and Filter States
    const [searchValue, setSearchValue] = useState('')
    
    const [filterValues, setFilterValues] = useState({
        moduleType: '',
        action: '',
        dateFrom: '',
        dateTo: ''
    })
    const [isSearching, setIsSearching] = useState(false)
    const [isFiltering, setIsFiltering] = useState(false)

    // ** Variables
    const columns = [
        {
            flex: 1,
            field: 'action',
            headerName: 'Action',
            renderCell: ({ row }) => {
                return (
                    
                    <span>{row?.action}</span>
                )
            }
        },
        {
            flex: 1,
            field: 'userName',
            headerName: 'User',
            renderCell: ({ row }) => {

                return (
                    <span>{row?.userName}</span>
                )
            }
        },
        {
            flex: 1,
            field: 'moduleType',
            headerName: 'Module Type',
            renderCell: ({ row }) => {

                return (
                    <span>{row?.moduleType}</span>
                )
            }
        },
        {
            flex: 1,
            field: 'createdAt',
            headerName: 'Timestamp',
            renderCell: ({ row }) => {

                return (
                    <span>{new Date(row?.createdAt).toLocaleString()}</span>
                )
            }
        },
        {
            flex: 1,
            field: 'description',
            headerName: 'Description',
            renderCell: ({ row }) => {

                return (
                    <span style={{ whiteSpace: 'normal', wordWrap: 'break-word' }}>{row?.description}</span>
                )
            }
        },
        {
            flex: 0.5,
            field: 'viewDetails',
            headerName: 'View Details',
            sortable: false,
            filterable: false,
            renderCell: ({ row }) => {

                return (
                    <IconButton
                        size="small"
                        onClick={() => {
                            setSelectedLogData(row);
                            setModalOpen(true);
                        }}
                        title="View JSON Data"
                    >
                        <Icon icon="mdi:eye" style={{ color: '#1976d2' }} />
                    </IconButton>
                )
            }
        }
    ]

    // ** Methods
    const getLogs = useCallback(() => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)

                // Handle the API response structure: response.data contains {data: [], currentPage, totalPages, totalData}
                if (response?.data?.data) {
                    setLogs(response.data)
                } else {
                    setLogs({ data: [], totalData: 0 })
                }
            },
            onResponseFailed() {
                setLoading(false)
                setLogs({ data: [], totalData: 0 })
            },
            onResponseError() {
                setLoading(false)
                setLogs({ data: [], totalData: 0 })
            }
        }

        getApiCall(GET_CAREER_LOGS(paginationModel.page, paginationModel.pageSize), responseHandler)
    }, [paginationModel])

    // ** Search and Filter Methods
    const performSearch = useCallback((searchQuery) => {
        if (!searchQuery.trim()) {
            setIsSearching(false)
            getLogs()

            return
        }

        setIsSearching(true)
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setIsSearching(true)

                if (response?.data?.data) {
                    setLogs(response.data)
                } else {
                    setLogs({ data: [], totalData: 0 })
                }
            },
            onResponseFailed() {
                setLoading(false)
                setIsSearching(false)
                setLogs({ data: [], totalData: 0 })
            },
            onResponseError() {
                setLoading(false)
                setIsSearching(false)
                setLogs({ data: [], totalData: 0 })
            }
        }

        getApiCall(SEARCH_CAREER_LOGS(searchQuery), responseHandler)
    }, [getLogs])

    const performFilter = useCallback((filters) => {
        const hasFilters = filters.moduleType || filters.action || filters.dateFrom || filters.dateTo

        if (!hasFilters) {
            setIsFiltering(false)
            getLogs()
            
            return
        }

        setIsFiltering(true)
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setIsFiltering(true)

                if (response?.data?.data) {
                    setLogs(response.data)
                } else {
                    setLogs({ data: [], totalData: 0 })
                }
            },
            onResponseFailed() {
                setLoading(false)
                setIsFiltering(false)
                setLogs({ data: [], totalData: 0 })
            },
            onResponseError() {
                setLoading(false)
                setIsFiltering(false)
                setLogs({ data: [], totalData: 0 })
            }
        }

        getApiCall(FILTER_CAREER_LOGS(filters.moduleType, filters.action, filters.dateFrom, filters.dateTo), responseHandler)
    }, [getLogs])

    // Only reset pagination when actually applying filters or starting a new search
    useEffect(() => {
        if (isSearching || isFiltering) {
            setPaginationModel(prev => ({ ...prev, page: 0 }))
        }
    }, [isSearching, isFiltering])

    useEffect(() => {
        if (isSearching) {
            performSearch(searchValue)
        } else if (isFiltering) {
            performFilter(filterValues)
        } else {
            getLogs()
        }
    }, [paginationModel, isSearching, isFiltering, performSearch, performFilter, getLogs])

    return {
        loading,
        logs,
        columns,
        paginationModel,
        setPaginationModel,
        modalOpen,
        setModalOpen,
        selectedLogData,
        setSelectedLogData,

        // Search functionality
        searchValue,
        setSearchValue,
        performSearch,
        isSearching,
        
        // Filter functionality
        filterValues,
        setFilterValues,
        performFilter,
        isFiltering
    }
}

export default useCareerLogs