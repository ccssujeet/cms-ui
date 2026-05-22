import { Button, Card, CardActions, CardContent, CardHeader, FormControl, Grid, InputLabel, Pagination, TextField } from '@mui/material'
import React from 'react'
import { useRouter } from 'next/router'
import useOperationLogView from './useOperationLogView'
import LogViewer from '../component/LogViewer'
import RepublicSpinner from 'src/components/common/spinner'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { format } from 'date-fns'
import { Clear } from '@mui/icons-material'



const OperationLogView = () => {
    const router = useRouter()
    const moduleName = router.query.moduleName

    const { logs, loading, page, setPage, searchLogData,  logId,
        setLogId, globalSearch, setGlobalSearch, slug, setSlug, startDate, setStartDate, endDate, setEndDate, clearFilters } = useOperationLogView()



    return (
        <>
            <Card>
                <CardHeader title={'Log Details'} />

                <CardContent>

                    <Grid container >
                        <Grid item sm={12} xs={12}>
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                <Grid container gap={2} alignItems="center">
                                    <Grid item xs={12} sm={2.5}>
                                        <FormControl fullWidth size="small">
                                            <DatePicker
                                                label="Start Date"
                                                value={startDate}
                                                onChange={(newValue) => setStartDate(newValue)}
                                                slotProps={{ 
                                                    textField: { fullWidth: true, size: 'small' },
                                                    toolbar: { hidden: true }
                                                }}
                                                format="dd/MM/yyyy"
                                            />
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={2.5}>
                                        <FormControl fullWidth size="small">
                                            <DatePicker
                                                label="End Date"
                                                value={endDate}
                                                onChange={(newValue) => setEndDate(newValue)}
                                                slotProps={{ 
                                                    textField: { fullWidth: true, size: 'small' },
                                                    toolbar: { hidden: true }
                                                }}
                                                format="dd/MM/yyyy"
                                            />
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={2}>
                                        <FormControl fullWidth size="small">
                                            <TextField 
                                                label='Log ID' 
                                                value={logId} 
                                                size='small'
                                                onChange={event => {
                                                    setLogId(event?.target?.value)
                                                }} 
                                            />
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={2.5}>
                                        <FormControl fullWidth size="small">
                                            <TextField 
                                                label='Search (Name/Email)' 
                                                value={globalSearch} 
                                                size='small'
                                                onChange={event => {
                                                    setGlobalSearch(event?.target?.value)
                                                }} 
                                                placeholder='Search by name or email' 
                                            />
                                        </FormControl>
                                    </Grid>
                                    {/* Story Slug - Only show for story-related modules */}
                                    {moduleName === 'story' && (
                                    <Grid item xs={12} sm={2.5}>
                                        <FormControl fullWidth size="small">
                                            <TextField 
                                                label='Story Slug' 
                                                value={slug} 
                                                size='small'
                                                onChange={event => {
                                                    setSlug(event?.target?.value)
                                                }} 
                                                placeholder='Search by slug' 
                                            />
                                        </FormControl>
                                    </Grid>
                                    )}
                                    <Grid item xs={12} sm={1.5}>
                                        <Button 
                                            variant='contained' 
                                            onClick={clearFilters}
                                            size="small"
                                            startIcon={<Clear />}
                                            sx={{ width: '100%', borderRadius: 20, bgcolor: 'grey.500' }}
                                        >
                                            Clear
                                        </Button>
                                    </Grid>
                                    <Grid item xs={12} sm={1.5}>
                                        <Button 
                                            variant='contained' 
                                            onClick={searchLogData}
                                            size="small"
                                            sx={{ width: '100%', borderRadius: 20 }}
                                        >
                                            Search
                                        </Button>
                                    </Grid>
                                </Grid>
                            </LocalizationProvider>


                        </Grid>




                        {
                            ((logs?.data?.length) ?

                                <Grid item xs={12}>
                                    {
                                        logs?.data?.map((eachLog, index) => {

                                            return <Grid key={index} item xs={12} sx={{ my: 3, border: 2 }}>
                                                <LogViewer logInfo={eachLog} moduleName={moduleName} />
                                            </Grid>
                                        })
                                    }
                                    <CardActions style={{ justifyContent: 'flex-end' }}>
                                        <Pagination
                                            defaultPage={1}
                                            siblingCount={1}
                                            count={logs?.totalPages}
                                            onChange={(_, page) => {
                                                setPage(page - 1)
                                            }} />
                                    </CardActions>
                                </Grid>
                                :
                                <Grid item xs={12} md={4} sx={{ fontWeight: 700 }}>
                                    No Data Found
                                </Grid>)
                        }


                    </Grid>

                </CardContent>

            </Card>

            <RepublicSpinner open={loading} />
        </>
    )
}

export default OperationLogView

