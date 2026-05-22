import { useEffect, useState, useCallback } from "react"
import { GET_APPLICANT_LIST, UPDATE_APPLICANT } from "src/services/http/EndPoints"
import { getApiCall, putApiCall } from "src/services/http/HttpClient"
import { getFullImageUrl } from "src/utils"
import { Icon } from "@iconify/react"
import { Stack, Typography, Select, MenuItem, Button, Card, CardContent, Box, Tooltip } from "@mui/material"
import { useContext } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { AuthContext } from "src/context/AuthContext"
import { RepublicDialog } from "src/components/common/republicDialog"

const useApplicantList = () => {
    // ** States
    const [loading, setLoading] = useState(false)
    const [applicants, setApplicants] = useState([])
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
    const [commentModalOpen, setCommentModalOpen] = useState(false)
    const [selectedApplicant, setSelectedApplicant] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    // NEW: Track selected applicant ids across pages
    const [selectedApplicantIds, setSelectedApplicantIds] = useState([])

    // Basic info modal state
    const [basicInfoModalOpen, setBasicInfoModalOpen] = useState(false)
    const [selectedBasicInfoApplicant, setSelectedBasicInfoApplicant] = useState(null)


    // Phase confirmation dialog state
    const [phaseConfirmationOpen, setPhaseConfirmationOpen] = useState(false)
    
    const [phaseConfirmationData, setPhaseConfirmationData] = useState({
        applicantId: null,
        newPhase: null,
        applicantName: null
    })

    // ** Auth Context
    const { user } = useContext(AuthContext)

    // Get designation from URL query parameter
    const searchParams = useSearchParams()
    const designation = searchParams.get('designation')

    // Check if user has permission to edit phase and comments
    // HR admin can edit both phase and comments
    // HR and Recruiter roles can edit both phase and comments
    const hasEditPermission = ['HR_ADMIN', 'HR', 'RECRUITER'].includes(user?.role)
    const hasPhaseEditPermission = ['HR_ADMIN', 'HR', 'RECRUITER'].includes(user?.role)

    // ** Methods
    const handleOpenCommentModal = (row) => {
        setSelectedApplicant(row)
        setCommentModalOpen(true)
    }

    const handleCloseCommentModal = () => {
        setCommentModalOpen(false)
        setSelectedApplicant(null)
    }

    const handleOpenBasicInfoModal = (applicant) => {
        setSelectedBasicInfoApplicant(applicant)
        setBasicInfoModalOpen(true)
    }

    const handleCloseBasicInfoModal = () => {
        setBasicInfoModalOpen(false)
        setSelectedBasicInfoApplicant(null)
    }


    // Phase confirmation dialog methods
    const handlePhaseChange = (applicantId, newPhase, applicantName) => {
        setPhaseConfirmationData({
            applicantId,
            newPhase,
            applicantName
        })
        setPhaseConfirmationOpen(true)
    }

    const handlePhaseConfirmationClose = () => {
        setPhaseConfirmationOpen(false)
        setPhaseConfirmationData({
            applicantId: null,
            newPhase: null,
            applicantName: null
        })
    }

    const handlePhaseConfirmationConfirm = () => {
        if (phaseConfirmationData.applicantId && phaseConfirmationData.newPhase) {
            performSelectionPhaseChange(phaseConfirmationData.applicantId, { selection_phase: phaseConfirmationData.newPhase })
        }
        handlePhaseConfirmationClose()
    }

    const SELECTION_PHASE = {
        APPLIED: 'applied',
        INTERVIEW: 'interview',
        SELECTED: 'selected',
        REJECTED: 'rejected',
        OFFERED: 'offered',
    }
    const SELECTION_PHASE_OPTIONS = Object.values(SELECTION_PHASE)

    const handleCommentSave = (newComment) => {
        if (selectedApplicant?._id && newComment.trim()) {
            // Use firstName and lastName from user object
            const recruiterName = user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user?.firstName || user?.name || user?.email || 'Unknown Recruiter'
            
            const newCommentEntry = {
                text: newComment.trim(),
                recruiter: recruiterName,
                timestamp: new Date().toISOString()
            }

            const existingComments = Array.isArray(selectedApplicant.comment)
                ? selectedApplicant.comment
                : []

            const updatedComments = [...existingComments, newCommentEntry]

            performSelectionPhaseChange(selectedApplicant._id, { comment: updatedComments })
        }
    }

    const handleSearch = (searchValue) => {
        // Reset to first page when search changes
        setPaginationModel(prev => ({ ...prev, page: 0 }))
        setSearchQuery(searchValue)
    }

    const getApplicants = useCallback(() => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                setApplicants(response?.data)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        // Use the designation from the hook that was called at the top level
        getApiCall(GET_APPLICANT_LIST(designation || '', paginationModel.page, paginationModel.pageSize, searchQuery), responseHandler)
    }, [paginationModel, designation, searchQuery])

    const performSelectionPhaseChange = (applicantId, rowUpdate) => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess() {
                setLoading(false)
                getApplicants()
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        putApiCall(UPDATE_APPLICANT(applicantId), rowUpdate, responseHandler)
    }

    useEffect(() => {
        getApplicants()
    }, [getApplicants])

    // ** Columns
    const baseColumns = [
        { field: 'first_name', headerName: 'Applicant Name', minWidth: 150, renderCell: ({ row }) => <span>{row?.first_name}</span> },
        { field: 'post_applied_for', headerName: 'Post', minWidth: 150, flex: 1, renderCell: ({ row }) => (
            <Tooltip 
                title={row?.post_applied_for || ''} 
                placement="top"
                disableHoverListener={!row?.post_applied_for}
            >
                <Box
                    component="span"
                    sx={{
                        cursor: 'default',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        width: '100%',
                        fontSize: '0.875rem',
                        color: 'text.primary',
                        display: 'block',
                        minHeight: '1.2em',
                        lineHeight: '1.2em'
                    }}
                >
                    {row?.post_applied_for || '--'}
                </Box>
            </Tooltip>
        )},
        { 
            field: 'email', 
            headerName: 'Email', 
            minWidth: 250, 
            flex: 1,
            renderCell: ({ row }) => (
                <Tooltip 
                    title={row?.email || ''} 
                    placement="top"
                    disableHoverListener={!row?.email}
                >
                    <Box
                        component="span"
                        sx={{
                            cursor: 'default',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            width: '100%',
                            fontSize: '0.875rem',
                            color: 'text.primary',
                            display: 'block',
                            minHeight: '1.2em',
                            lineHeight: '1.2em'
                        }}
                    >
                        {row?.email || '--'}
                    </Box>
                </Tooltip>
            ) 
        },
        
        //Donot remove this commented code
        // { field: 'phone', headerName: 'Phone', minWidth: 120, renderCell: ({ row }) => <span>{row?.phone}</span> },
        // { field: 'current_ctc', headerName: 'Current CTC', minWidth: 120, valueGetter: (params) => params.row?.addition_data?.current_ctc || '-' },
        // { field: 'joining_availability', headerName: 'Joining Availability', minWidth: 150, valueGetter: (params) => params.row?.addition_data?.joining_availability || '-' },
        { field: 'current_location', headerName: 'Current Location', minWidth: 150, valueGetter: (params) => params.row?.addition_data?.current_location || '-' },
        { field: 'createdAt', headerName: 'Created At', minWidth: 120, renderCell: ({ row }) => <span>{new Date(row?.createdAt).toLocaleDateString()}</span> },
    ]

    // Phase column - show for users with phase edit permissions
    const phaseColumn = [{
        field: 'selection_phase',
        headerName: 'Phase',
        minWidth: 150,
        renderCell: ({ row }) => {
            if (hasPhaseEditPermission) {
                const handleChange = (e) => {
                    handlePhaseChange(row._id, e.target.value, row?.first_name)
                }

                return (
                    <Select 
                        size="small" 
                        fullWidth 
                        value={row?.selection_phase || SELECTION_PHASE.APPLIED} 
                        onChange={handleChange}
                        sx={{
                            '& .MuiSelect-select': {
                                py: 1,
                                px: 1.5,
                                fontSize: '0.875rem',
                                fontWeight: 500,
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'grey.300',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'primary.main',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'primary.main',
                                borderWidth: 2,
                            }
                        }}
                    >
                        {SELECTION_PHASE_OPTIONS.map((phase) => (
                            <MenuItem 
                                key={phase} 
                                value={phase}
                                sx={{
                                    fontSize: '0.875rem',
                                    py: 1,
                                    px: 2
                                }}
                            >
                                {phase.toUpperCase()}
                            </MenuItem>
                        ))}
                    </Select>
                )
            } else {
                // Readonly display for other roles
                return (
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            p: 1.5,
                            backgroundColor: 'grey.50',
                            borderRadius: 1,
                            border: '1px solid',
                            borderColor: 'grey.200',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            color: 'text.primary'
                        }}
                    >
                        {row?.selection_phase || SELECTION_PHASE.APPLIED}
                    </Typography>
                )
            }
        }
    }]

    // Comments column - always show, with edit permissions based on role
    const commentsColumn = [{
        flex: 1.5,
        field: 'comments',
        headerName: 'Comments',
        minWidth: 300,
        renderCell: ({ row }) => {
            const comments = Array.isArray(row?.comment) ? row.comment : []

            // Show latest comments first
            const reversedComments = [...comments].reverse()

            // Function to format recruiter name
            const formatRecruiterName = (recruiterName) => {
                // If recruiterName is already a proper name (not an email), use it directly
                if (recruiterName && !recruiterName.includes('@')) {
                    return recruiterName
                }
                
                // If it's an email, try to get the current user's name as fallback
                if (user?.firstName && user?.lastName) {
                    return `${user.firstName} ${user.lastName}`
                }
                
                // Fallback to user's firstName only if lastName is not available
                if (user?.firstName) {
                    return user.firstName
                }
                
                // Fallback to user's name if firstName is not available
                if (user?.name) {
                    return user.name
                }
                
                // Final fallback
                return 'Unknown Recruiter'
            }

            if (hasEditPermission) {
                return (
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        height: '100%',
                        py: 2,
                        gap: 1
                    }}>
                        {/* Scrollable Container */}
                        <Box sx={{
                            flex: 1,
                            maxHeight: '160px',
                            overflowY: 'auto',
                            pr: 1,
                            '&::-webkit-scrollbar': { width: '5px' },
                            '&::-webkit-scrollbar-thumb': { backgroundColor: '#e0e0e0', borderRadius: '10px' }
                        }}>
                            {reversedComments.length > 0 ? (
                                reversedComments.map((comment, index) => (
                                    <Card key={index} variant="outlined" sx={{ mb: 1, bgcolor: '#fcfcfc' }}>
                                        <CardContent sx={{ p: '8px !important' }}>
                                            <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', display: 'block' }}>
                                                {formatRecruiterName(comment.recruiter)}
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontSize: '0.8rem', my: 0.5 }}>
                                                {comment.text}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.65rem' }}>
                                                {new Date(comment.timestamp).toLocaleString()}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                ))
                            ) : (
                                <Typography variant="caption" color="text.disabled">No comments yet</Typography>
                            )}
                        </Box>

                        {/* Persistent Button - Stays at bottom */}
                        <Button
                            size="small"
                            variant="outlined"
                            fullWidth
                            onClick={() => handleOpenCommentModal(row)}
                            startIcon={<Icon icon="material-symbols:add" />}
                            sx={{ flexShrink: 0, fontSize: '0.75rem' }}
                        >
                            Add Comment
                        </Button>
                    </Box>
                )
            } else {
                // Readonly display for other roles
                return (
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        height: '100%',
                        py: 2,
                        gap: 1
                    }}>
                        {/* Scrollable Container */}
                        <Box sx={{
                            flex: 1,
                            maxHeight: '160px',
                            overflowY: 'auto',
                            pr: 1,
                            '&::-webkit-scrollbar': { width: '5px' },
                            '&::-webkit-scrollbar-thumb': { backgroundColor: '#e0e0e0', borderRadius: '10px' }
                        }}>
                            {reversedComments.length > 0 ? (
                                reversedComments.map((comment, index) => (
                                    <Card key={index} variant="outlined" sx={{ mb: 1, bgcolor: '#fcfcfc' }}>
                                        <CardContent sx={{ p: '8px !important' }}>
                                            <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', display: 'block' }}>
                                                {formatRecruiterName(comment.recruiter)}
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontSize: '0.8rem', my: 0.5 }}>
                                                {comment.text}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.65rem' }}>
                                                {new Date(comment.timestamp).toLocaleString()}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                ))
                            ) : (
                                <Typography variant="caption" color="text.disabled">No comments yet</Typography>
                            )}
                        </Box>

                        {/* Show readonly label for non-edit users */}
                        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', py: 1 }}>
                            Read Only
                        </Typography>
                    </Box>
                )
            }
        }
    }]

    const columns = [
        ...baseColumns,
        ...phaseColumn,
        {
            flex: 1, field: 'resume', headerName: 'Resume', type: 'actions', minWidth: 120,
            getActions: ({ row }) => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    {row?.resume?.length > 0 ? (
                        <Button
                            variant="outlined"
                            size="small"
                            onClick={() => window.open(getFullImageUrl(row?.resume), '_blank')}
                            startIcon={<Icon icon="lsicon:view-outline" fontSize={16} />}
                            sx={{ textTransform: 'none' }}
                        >
                            View
                        </Button>
                    ) : '--'}
                </Stack>
            ]
        },
        {
            flex: 1, field: 'cover_letter', headerName: 'Cover Letter', type: 'actions', minWidth: 140,
            getActions: ({ row }) => [
                <Stack key={1} direction={'row'} gap={5} alignItems={'center'}>
                    {row?.cover_letter ? (
                        <Button
                            variant="outlined"
                            size="small"
                            onClick={() => window.open(getFullImageUrl(row?.cover_letter), '_blank')}
                            startIcon={<Icon icon="lsicon:view-outline" fontSize={16} />}
                            sx={{ textTransform: 'none' }}
                        >
                            View
                        </Button>
                    ) : '--'}
                </Stack>
            ]
        },
        {
            flex: 1, field: 'basic_info', headerName: 'Basic Info', type: 'actions', minWidth: 120,
            getActions: ({ row }) => [
                <Stack key={3} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon onClick={() => handleOpenBasicInfoModal(row)} cursor="pointer" icon="lsicon:view-outline" fontSize={25} />
                </Stack>
            ]
        },
        ...commentsColumn
    ]

    return {
        loading,
        applicants,
        columns,
        paginationModel,
        setPaginationModel,
        commentModalOpen,
        selectedApplicant,
        handleCloseCommentModal,
        handleCommentSave,
        selectedApplicantIds,
        setSelectedApplicantIds,
        basicInfoModalOpen,
        selectedBasicInfoApplicant,
        handleCloseBasicInfoModal,
        handleOpenBasicInfoModal,


        // Phase confirmation dialog
        phaseConfirmationOpen,
        phaseConfirmationData,
        handlePhaseConfirmationClose,
        handlePhaseConfirmationConfirm,

        // Search functionality
        handleSearch,
    }
}

export default useApplicantList
