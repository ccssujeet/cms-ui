import { Button, Card, CardContent, CardHeader, Stack, Dialog, DialogTitle, DialogContent, DialogActions, TextField, IconButton, Box } from "@mui/material"
import { DataGrid } from "@mui/x-data-grid"
import { PATH } from "src/router/Path"
import RepublicSpinner from "../common/spinner"
import useCareer from "./useCareer"
import { useContext, useRef, useEffect } from "react"
import { AuthContext } from "src/context/AuthContext"

const Career = () => {

    const {
        router,

        loading,
        careers,

        columns,
        deleteCareerId,

        paginationModel,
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
    } = useCareer()

    // Debouncing for search
    const searchTimeoutRef = useRef(null)

    // Handle search input change
    const handleSearchChange = (e) => {
        const value = e.target.value
        setSearchValue(value)

        // Clear existing timeout
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current)
        }

        // Set new timeout for debounced search
        searchTimeoutRef.current = setTimeout(() => {
            performSearch(value)
        }, 500) // 500ms debounce
    }

    // Cleanup timeout on component unmount
    useEffect(() => {
        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current)
            }
        }
    }, [])

     // Auth Context
    const { user } = useContext(AuthContext)

    return (
        <>
            <Card>
                <CardHeader
                    title={'Career'}
                    action={
                        <Stack direction='row' spacing={2}>

                            <Button
                                fullWidth
                                size='small'
                                color='success'
                                onClick={() => {
                                    router.push(PATH.CAREER_APPLICANT_LIST)
                                }}
                                variant='contained'
                            >
                                Applicant List
                            </Button>

                            <Button
                                fullWidth
                                size='small'
                                color='info'
                                onClick={() => {
                                    router.push(PATH.NOTIFIED_RESUME_LISTING)
                                }}
                                variant='contained'
                            >
                                Notified Resume
                            </Button>

                {user?.accessType !== 'RECRUITER' && user?.accessType !== 'HR' && (
                            <Button
                                fullWidth
                                size='small'
                                color='warning'
                                onClick={() => {
                                    router.push(PATH.CAREER_BLACKLIST)
                                }}
                                variant='contained'
                            >
                                Blacklist Manager
                            </Button>
                )}
                            <Button
                                fullWidth
                                size='small'
                                color='success'
                                onClick={() => {
                                    router.push(PATH.CAREER_CREATE)
                                }}
                                variant='contained'
                            >
                                Create
                            </Button>

                        </Stack>
                    }
                />
                <CardContent>
                    {/* Search Input */}
                    <TextField
                        fullWidth
                        label="Search Careers"
                        value={searchValue}
                        onChange={handleSearchChange}
                        placeholder="Search by designation, type, location, or status..."
                        variant="outlined"
                        InputProps={{
                            endAdornment: searchValue && (
                                <IconButton
                                    size="small"
                                    title="Clear"
                                    aria-label="Clear"
                                    onClick={() => {
                                        setSearchValue('')
                                        performSearch('')
                                    }}
                                >
                                    <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </Box>
                                </IconButton>
                            )
                        }}
                        sx={{ 
                            mb: 3,
                            width: '50%',
                            mx: 'auto'
                        }}
                    />
                    {
                        loading ? <RepublicSpinner open={true} /> :
                            <DataGrid
                                key={'career-list'}
                                loading={loading}
                                autoHeight
                                rowCount={careers?.totalData}
                                rows={careers?.data ?? []}
                                columns={columns}
                                pagination
                                pageSizeOptions={[]}
                                paginationModel={paginationModel}
                                onPaginationModelChange={setPaginationModel}
                                getRowId={row => row?._id}
                                paginationMode='server'
                                disableRowSelectionOnClick
                                disableVirtualization
                            />
                    }
                </CardContent>
            </Card>

            {/* Confirmation Dialog for Delete */}
            <Dialog open={confirmDeleteOpen} onClose={cancelDelete}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete this career?
                </DialogContent>
                <DialogActions>
                    <Button onClick={cancelDelete} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={confirmDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default Career