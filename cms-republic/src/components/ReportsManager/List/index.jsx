import { FormControl, InputLabel, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import RepublicSpinner from "src/components/common/spinner";
import Filter from "../../common/filter/Filter";
import ReportRow from "./ReportRow";
import useReportList from "./useReportList";

export const ReportsManager = () => {

    const {
        loading,
        reportPageTranslation,

        exportToExcel,

        reportResponse,
        initialApiCall,

        setSelectedUserId,
        setSelectedCategoryId,
        startDateRange,
        endDateRange,
        quickRange,
        handleQuickRangeChange,

        handleOnChangeRange,
        searchDateFilterHandler
    } = useReportList()

    return (
        <>
            <Card>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Grid container>
                                <Grid container spacing={2} alignItems="flex-start">
                                    {/* Quick Range Select */}
                                    <Grid item xs={2}>
                                        <FormControl fullWidth>
                                            <InputLabel>Quick Range</InputLabel>
                                            <Select
                                                value={quickRange}
                                                label="Quick Range"
                                                onChange={handleQuickRangeChange}
                                                fullWidth
                                            >
                                                <MenuItem value="">Custom</MenuItem>
                                                <MenuItem value="1">Last 1 Hour</MenuItem>
                                                <MenuItem value="2">Last 2 Hours</MenuItem>
                                                <MenuItem value="3">Last 3 Hours</MenuItem>
                                                <MenuItem value="4">Last 4 Hours</MenuItem>
                                                <MenuItem value="5">Last 5 Hours</MenuItem>
                                                <MenuItem value="6">Last 6 Hours</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    {/* Filter */}
                                    <Grid item xs={9}>
                                        <Filter
                                            startDateRange={startDateRange}
                                            endDateRange={endDateRange}
                                            handleOnChangeRange={handleOnChangeRange}
                                            searchDateFilterHandler={searchDateFilterHandler}
                                            setSelectedUserId={setSelectedUserId}
                                            setSelectedCategoryId={setSelectedCategoryId}
                                            filter={{
                                                searchInput: { visibility: false },
                                                storyType: { visibility: false },
                                                dateRange: { visibility: true },
                                                dateTimeRange: { visibility: false },
                                                user: { visibility: true },
                                                category: { visibility: true },
                                                createdBy: { visibility: false },
                                                deviceType: { visibility: false },
                                                statusCode: { visibility: false }
                                            }}
                                            properties={{
                                                dateRange: { monthsShown: 1, selectsRange: true },
                                                category: { multiple: true, disableCloseOnSelect: true },
                                                user: { multiple: true, disableCloseOnSelect: true }
                                            }}
                                        />
                                    </Grid>

                                    {/* Export Button */}
                                    <Grid item xs={1}>
                                        <Button fullWidth variant="contained" onClick={exportToExcel}>
                                            {reportPageTranslation?.action?.exportToExcel}
                                        </Button>
                                    </Grid>
                                </Grid>

                            </Grid>
                        </Grid>

                        {
                            !initialApiCall && (
                                <Grid item xs={12}>
                                    {/* Show Message to User to do activity to fetch report data */}
                                    <div style={{ textAlign: 'center', padding: '20px' }}>
                                        {'Please select a category or user, or set the date range to fetch the report data or Click on Search Icon.'}
                                    </div>
                                </Grid>
                            )
                        }

                        <Grid item xs={12}>
                            <TableContainer component={Paper}>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell />
                                            <TableCell>{reportPageTranslation?.listing?.tableColumn?.categoryName}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.regular}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.liveBlog}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.video}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.gallery}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.agency}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.opinion}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.deepFocus}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.shows}</TableCell>
                                            {/* <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.shorts}</TableCell> */}
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.debate}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.webStories}</TableCell>
                                            <TableCell align="right">{reportPageTranslation?.listing?.tableColumn?.visualStories}</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {reportResponse?.map(row => {
                                            return (
                                                <ReportRow key={row?.id} row={row} />
                                            )
                                        })}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
            <RepublicSpinner open={loading} />
        </>
    )
}
