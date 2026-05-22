import { Icon } from "@iconify/react"
import { IconButton, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material"
import { useRouter } from "next/navigation"
import { useEffect, useState, useRef, useCallback } from "react"
import { PATH } from "src/router/Path"
import { GET_CAREERS, UPDATE_CAREER, DELETE_CAREER, SEARCH_CAREERS } from "src/services/http/EndPoints"
import { getApiCall, putApiCall, deleteApiCall } from "src/services/http/HttpClient"

const useCareer = () => {

    // ** States
    const [loading, setLoading] = useState(false)
    const [careers, setCareers] = useState([])
    const [deleteCareerId, setDeleteCareerId] = useState(null)
    const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
    const [careerToDelete, setCareerToDelete] = useState(null)

    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10
    })

    // ** Search States
    const [searchValue, setSearchValue] = useState('')
    const [isSearching, setIsSearching] = useState(false)

    // ** Predefined hooks
    const router = useRouter()

    // ** Variables
    const columns = [
        {
            flex: 1,
            field: 'type',
            headerName: 'Type',
            renderCell: ({ row }) => {
                return (
                    <span>{row?.type}</span>
                )
            }
        },
        {
            flex: 1,
            field: 'designation',
            headerName: 'Designation',
            renderCell: ({ row }) => {
                return (
                    <span style={{ whiteSpace: 'normal', wordWrap: 'break-word' }}>{row?.designation}</span>
                )
            }
        },
        {
            flex: 1,
            field: 'location',
            headerName: 'Location',
            renderCell: ({ row }) => {
                return (
                    <span>
                        {row?.location ? row.location : (row?.state && row?.city ? `${row.state}, ${row.city}` : 'N/A')}
                    </span>
                )
            }
        },
        {
            flex: 1,
            minWidth: 120,
            field: 'viewApplicants',
            headerName: 'View Applicants',
            renderCell: ({ row }) => {
                return (
                    <IconButton
                        size='medium'
                        onClick={() => {
                            // Navigate to applicant list with designation filter
                            const designation = encodeURIComponent(row?.designation || '')
                            router.push(`${PATH.CAREER_APPLICANT_LIST}?designation=${designation}`)
                        }}
                        title="View Applicants"
                        sx={{
                            backgroundColor: 'error.light', // 👈 light red
                            color: '#fff',
                            '&:hover': {
                                backgroundColor: 'error.main',
                                transform: 'scale(1.05)',
                            },
                            transition: 'all 0.2s ease-in-out',
                            borderRadius: '8px',
                            padding: '8px',
                            marginLeft: '30px',
                            }}
                    >
                        <Icon icon='mdi:account-group-outline' fontSize={24} />
                    </IconButton>
                )
            }
        },
        {
            flex: 0.1,
            minWidth: 80,
            field: 'isDeleted',
            headerName: 'Delete',
            renderCell: params => {
                return (
                    <IconButton
                        size='small'
                        onClick={() => {
                            handleDeleteCareer(params?.id)
                        }}
                    >
                        <Icon icon='material-symbols:delete-outline' />
                    </IconButton>
                )
            }
        },
        {
            flex: 1,
            field: 'actions',
            type: 'actions',
            headerName: 'Actions',
            getActions: ({ row }) => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            if (row?._id) {
                                router.push(`${PATH.CAREER_UPDATE}/${row._id}`)
                            }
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

    const handleDeleteCareer = (id) => {
        setCareerToDelete(id)
        setConfirmDeleteOpen(true)
    }

    const confirmDelete = () => {
        setConfirmDeleteOpen(false)
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setDeleteCareerId(null)
                getCareers()
            },
            onResponseFailed(error) {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        deleteApiCall(DELETE_CAREER(careerToDelete), responseHandler)
    }

    const cancelDelete = () => {
        setConfirmDeleteOpen(false)
        setCareerToDelete(null)
    }

    // ** Methods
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

        getApiCall(GET_CAREERS('',paginationModel.page, paginationModel.pageSize), responseHandler)
    }

    // ** Search Methods
    const performSearch = useCallback((searchQuery) => {
        if (!searchQuery.trim()) {
            setIsSearching(false)
            getCareers()
            
            return
        }

        setIsSearching(true)
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setCareers(response?.data)
            },
            onResponseFailed() {
                setLoading(false)
                setIsSearching(false)
                setCareers({ data: [], totalData: 0 })
            },
            onResponseError() {
                setLoading(false)
                setIsSearching(false)
                setCareers({ data: [], totalData: 0 })
            }
        }

        getApiCall(SEARCH_CAREERS(searchQuery), responseHandler)
    }, [])

    // Handle pagination changes - only call getCareers normally, search is handled separately
    useEffect(() => {
        if (!isSearching) {
            getCareers()
        }
    }, [paginationModel, isSearching])

    // Handle search input changes (debounced in component)
    useEffect(() => {
        if (!searchValue.trim() && isSearching) {
            setIsSearching(false)
            getCareers()
        }
    }, [searchValue, isSearching])

    return {
        router,
        loading,
        careers,
        columns,
        paginationModel,
        deleteCareerId,
        setDeleteCareerId,
        setPaginationModel,
        confirmDeleteOpen,
        careerToDelete,
        confirmDelete,
        cancelDelete,
        
        // Search functionality
        searchValue,
        setSearchValue,
        performSearch,
        isSearching
    }
}

export default useCareer
