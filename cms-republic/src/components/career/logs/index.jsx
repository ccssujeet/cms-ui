import { Card, CardContent, CardHeader, TextField, Stack, Button, Box, MenuItem, Select, FormControl, InputLabel, Grid, Chip, IconButton, Typography, InputAdornment } from "@mui/material"
import { DataGrid } from "@mui/x-data-grid"
import { useState, useEffect, useRef } from "react"
import RepublicSpinner from "../../common/spinner"
import useCareerLogs from "./useCareerLogs"
import JsonDiffModal from "./JsonDiffModal"
import { Icon } from "@iconify/react"

const CareerLogs = () => {

    const {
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
    } = useCareerLogs()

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

    // Handle filter changes
    const handleFilterChange = (field, value) => {
        setFilterValues(prev => ({
            ...prev,
            [field]: value
        }))
    }

    // Handle filter submission
    const handleFilterSubmit = () => {
        const hasFilters = filterValues.moduleType || filterValues.action || filterValues.dateFrom || filterValues.dateTo
        if (hasFilters) {
            performFilter(filterValues)
        }
    }

    // Handle filter reset
    const handleFilterReset = () => {
        setFilterValues({
            moduleType: '',
            action: '',
            dateFrom: '',
            dateTo: ''
        })

        // Only call API if there were previously active filters
        const hadFilters = filterValues.moduleType || filterValues.action || filterValues.dateFrom || filterValues.dateTo
        if (hadFilters) {
            performFilter({
                moduleType: '',
                action: '',
                dateFrom: '',
                dateTo: ''
            })
        }
    }

    return (
        <>
            <Card>
                <CardHeader
                    title={'HR Career Logs'}
                />
                <CardContent>
                    {/* Search and Filter Section */}
                    <Stack spacing={3} sx={{ mb: 3 }}>
                        {/* Search Input */}
                        <TextField
                            fullWidth
                            label="Search Logs"
                            value={searchValue}
                            onChange={handleSearchChange}
                            placeholder="Search by action, user, module type, or description..."
                            variant="outlined"
                            InputProps={{
                                endAdornment: searchValue && (
                                    <InputAdornment position="end">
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
                                    </InputAdornment>
                                )
                            }}
                            sx={{ 
                                width: '50%',
                                mx: 'auto'
                            }}
                        />

                        {/* Filter Section */}
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={3}>
                                <FormControl fullWidth>
                                    <InputLabel>Module Type</InputLabel>
                                    <Select
                                        value={filterValues.moduleType}
                                        label="Module Type"
                                        onChange={(e) => handleFilterChange('moduleType', e.target.value)}
                                    >
                                        <MenuItem value="">All Modules</MenuItem>
                                        <MenuItem value="CAREER">Career</MenuItem>
                                        <MenuItem value="APPLICANT">Applicant</MenuItem>
                                        <MenuItem value="DEPARTMENT">Department</MenuItem>
                                        <MenuItem value="BLACKLIST">Blacklist</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <FormControl fullWidth>
                                    <InputLabel>Action</InputLabel>
                                    <Select
                                        value={filterValues.action}
                                        label="Action"
                                        onChange={(e) => handleFilterChange('action', e.target.value)}
                                    >
                                        <MenuItem value="">All Actions</MenuItem>
                                        <MenuItem value="CREATE">Create</MenuItem>
                                        <MenuItem value="UPDATE">Update</MenuItem>
                                        <MenuItem value="DELETE">Delete</MenuItem>
                                        <MenuItem value="VIEW">View</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <TextField
                                    fullWidth
                                    label="From Date"
                                    type="date"
                                    value={filterValues.dateFrom}
                                    onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <TextField
                                    fullWidth
                                    label="To Date"
                                    type="date"
                                    value={filterValues.dateTo}
                                    onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                />
                            </Grid>
                        </Grid>

                        {/* Filter Actions */}
                        <Stack direction="row" spacing={2} justifyContent="flex-end">
                            <Button
                                variant="outlined"
                                onClick={handleFilterReset}
                                startIcon={<Icon icon="mdi:filter-off" />}
                            >
                                Reset Filters
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleFilterSubmit}
                                startIcon={<Icon icon="mdi:filter" />}
                            >
                                Apply Filters
                            </Button>
                        </Stack>

                        {/* Active Filters Display */}
                        {(filterValues.moduleType || filterValues.action || filterValues.dateFrom || filterValues.dateTo) && (
                            <Box>
                                <Typography variant="subtitle2" gutterBottom>
                                    Active Filters:
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                    {filterValues.moduleType && (
                                        <Chip
                                            label={`Module: ${filterValues.moduleType}`}
                                            onDelete={() => handleFilterChange('moduleType', '')}
                                            variant="outlined"
                                        />
                                    )}
                                    {filterValues.action && (
                                        <Chip
                                            label={`Action: ${filterValues.action}`}
                                            onDelete={() => handleFilterChange('action', '')}
                                            variant="outlined"
                                        />
                                    )}
                                    {filterValues.dateFrom && (
                                        <Chip
                                            label={`From: ${filterValues.dateFrom}`}
                                            onDelete={() => handleFilterChange('dateFrom', '')}
                                            variant="outlined"
                                        />
                                    )}
                                    {filterValues.dateTo && (
                                        <Chip
                                            label={`To: ${filterValues.dateTo}`}
                                            onDelete={() => handleFilterChange('dateTo', '')}
                                            variant="outlined"
                                        />
                                    )}
                                </Stack>
                            </Box>
                        )}
                    </Stack>

                    {/* DataGrid */}
                    {loading ? <RepublicSpinner open={true} /> :
                        <DataGrid
                            key={'career-logs-list'}
                            loading={loading}
                            autoHeight
                            rowCount={logs?.totalData || logs?.length}
                            rows={logs?.data ?? logs ?? []}
                            columns={columns}
                            pagination
                            pageSizeOptions={[]}
                            paginationModel={paginationModel}
                            onPaginationModelChange={setPaginationModel}
                            getRowId={row => row?.id || row?._id}
                            paginationMode='server'
                            disableRowSelectionOnClick
                            disableVirtualization
                        />
                    }
                </CardContent>
            </Card>

            {/* JSON Diff Modal */}
            <JsonDiffModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                logData={selectedLogData}
            />
        </>
    )
}

export default CareerLogs