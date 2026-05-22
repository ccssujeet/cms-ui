import { Icon } from "@iconify/react"
import { Button, Card, CardContent, CardHeader, FormControl, InputLabel, MenuItem, Select, Stack, Box, Typography, TextField } from "@mui/material"
import { DataGrid } from "@mui/x-data-grid"
import RepublicSpinner from "src/components/common/spinner"
import { EXPORT_APPLICANTS } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"
import { CommentEditModal, BasicInfoViewModal } from "./modal"
import useApplicantList from "./useApplicantList"
import { useState, useContext, useEffect } from "react"
import useCareer from "../useCareer"
import { AuthContext } from "src/context/AuthContext"
import { RepublicDialog } from "src/components/common/republicDialog"
import { useRouter, useSearchParams } from "next/navigation"
import { PATH } from "src/router/Path"

const ApplicantList = () => {
    const {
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
        handleSearch: handleSearchFromHook,
    } = useApplicantList()

    // Auth Context
    const { user } = useContext(AuthContext)

    // Router
    const router = useRouter()

    // Careers
    const { careers } = useCareer()
    const [selectedCareer, setSelectedCareer] = useState("")

    const handleCareerChange = (event) => {
        setSelectedCareer(event.target.value)
    }

    const handleExport = () => {
        const jobId = selectedCareer || null
        const ids = selectedApplicantIds?.length > 0 ? selectedApplicantIds?.join(",") : null

        const url = EXPORT_APPLICANTS(jobId, ids)

        const responseHandler = {
            onResponseSuccess(response) {
                const blob = new Blob([response], { type: "application/octet-stream" })
                const link = document.createElement("a")
                link.href = window.URL.createObjectURL(blob)
                link.download = "applicants_export.csv" // adjust extension if needed
                link.click()
            },
            onResponseFailed(err) {
                console.error("Export failed", err)
            },
            onResponseError() {
                console.error("Unexpected error during export")
            }
        }

        getApiCall(url, responseHandler, { responseType: "blob" }) // ensure API client supports blobs
    }

    const handleSearch = (searchValue) => {
        // Pass the search value to the useApplicantList hook
        handleSearchFromHook(searchValue)
    }

    return (
        <>
            <Card>
                <CardHeader
                    title={'Applicants'}
                    action={
                        <Stack direction="row" spacing={2} alignItems="center">
                            {/* Search Input Field */}
                            <TextField
                                size="small"
                                placeholder="Search applicants..."
                                variant="outlined"
                                sx={{ minWidth: 250 }}
                                onChange={(e) => handleSearch(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <Icon icon="mdi:magnify" style={{ marginRight: 8, color: '#666' }} />
                                    )
                                }}
                            />

                            {/* <FormControl size="small" sx={{ minWidth: 200 }}>
                                <InputLabel id="career-select-label">Select Career</InputLabel>
                                <Select
                                    labelId="career-select-label"
                                    value={selectedCareer}
                                    onChange={handleCareerChange}
                                    label="Select Career"
                                >
                                    {careers?.data?.map((career) => (
                                        <MenuItem key={career._id} value={career._id}>
                                            {career.designation} ({career.type})
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl> */}

                            {/* {user?.accessType !== 'RECRUITER' && user?.accessType !== 'HR' && ( */}
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<Icon icon="mdi:export" />}
                                    onClick={handleExport}
                                >
                                    Export
                                </Button>
                            {/* ) */}

                            <Button
                                variant="outlined"
                                color="secondary"
                                startIcon={<Icon icon="mdi:account-group" />}
                                onClick={() => router.push(PATH.SUBSCRIBED_USERS_LISTING)}
                            >
                                Subscribed Users
                            </Button>
                        </Stack>
                    }
                />
                <CardContent>
                    {
                        loading ? <RepublicSpinner open={true} /> :
                        (applicants?.data?.length === 0 && !loading ? (
                            <Box 
                                sx={{ 
                                    display: 'flex', 
                                    flexDirection: 'column',
                                    alignItems: 'center', 
                                    justifyContent: 'center', 
                                    py: 8,
                                    minHeight: 200
                                }}
                            >
                                <Icon 
                                    icon="mdi:emoticon-sad-outline" 
                                    fontSize={64} 
                                    color="#9e9e9e" 
                                    style={{ marginBottom: 16 }}
                                />
                                <Typography 
                                    variant="h6" 
                                    color="text.secondary"
                                    sx={{ textAlign: 'center', maxWidth: 400 }}
                                >
                                    No data found
                                </Typography>
                                <Typography 
                                    variant="body2" 
                                    color="text.secondary"
                                    sx={{ textAlign: 'center', mt: 1 }}
                                >
                                    There are no job applications for this designation at the moment.
                                </Typography>
                            </Box>
                        ) : (
                            <DataGrid
                                key={'applicant-list'}
                                loading={loading}
                                rowHeight={110}
                                rowCount={applicants?.totalData}
                                autoHeight
                                rows={applicants?.data ?? []}
                                columns={columns}
                                pagination
                                pageSizeOptions={[]}
                                paginationModel={paginationModel}
                                onPaginationModelChange={setPaginationModel}
                                getRowId={row => row?._id}
                                paginationMode='server'
                                checkboxSelection
                                disableRowSelectionOnClick
                                disableVirtualization
                                rowSelectionModel={selectedApplicantIds}
                                onRowSelectionModelChange={(newSelection) => {
                                    // merge with existing across pages
                                    setSelectedApplicantIds((prev) => {
                                        const set = new Set(prev)
                                        newSelection.forEach((id) => set.add(id))

                                        // also remove ids from this page that were unselected
                                        const currentPageIds = applicants?.data?.map((a) => a._id) || []
                                        currentPageIds.forEach((id) => {
                                            if (!newSelection.includes(id)) set.delete(id)
                                        })
                                        
return Array.from(set)
                                    })
                                }}
                            />
                        ))
                    }
                </CardContent>
            </Card>

            <CommentEditModal
                open={commentModalOpen}
                onClose={handleCloseCommentModal}
                onSave={handleCommentSave}
                previousComments={selectedApplicant?.comment || []}
                user={user}
            />

            <BasicInfoViewModal
                open={basicInfoModalOpen}
                onClose={handleCloseBasicInfoModal}
                applicant={selectedBasicInfoApplicant}
            />


            {/* Phase Confirmation Dialog */}
            {/* {user?.accessType !== 'RECRUITER' && user?.accessType !== 'HR' && ( */}
                <RepublicDialog
                    open={phaseConfirmationOpen}
                    title="Confirm Phase Change"
                    description={`Are you sure you want to change ${phaseConfirmationData.applicantName || 'this applicant'}'s phase to ${phaseConfirmationData.newPhase || ''}?`}
                    positiveLabel="Confirm"
                    negativeLabel="Cancel"
                    handlePositive={handlePhaseConfirmationConfirm}
                    handleNegative={handlePhaseConfirmationClose}
                    handleClose={handlePhaseConfirmationClose}
                />
            {/* )} */}
        </>
    )
}

export default ApplicantList
