import { Button, Card, CardContent, CardHeader, Grid, Select, Stack } from '@mui/material'
import useErrorLogsListing from "./useErrorLogsListing";
import SearchTextField from 'src/components/common/SearchTextField';
import { DataGrid } from '@mui/x-data-grid'
import Filter from 'src/components/common/filter/Filter';

const ErrorLogList = () => {

  const {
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

    searchDateFilterHandler,

    setDevice,
    setHttpStatusCode,

    downloadCsv

  } = useErrorLogsListing()

  const listingTranslation = errorLogsTranslation?.listing

  return (
    <Card>
      <CardHeader
        title={listingTranslation?.title}
        action={
          <Button
            size='large'
            variant='contained'
            color='success'
            onClick={() => {
              // API CALL FOR CREATE
              downloadCsv()
            }}
          >
            {listingTranslation?.action}
          </Button>
        }
      />
      <CardContent>
        <Stack direction={'column'} gap={5}>
          <Grid container gap={5}>
            <Grid item xs={12}>
              <Filter
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                handleSearch={handleSearch}
                startDateRange={startDateRange}
                endDateRange={endDateRange}
                handleOnChangeRange={handleOnChangeRange}
                searchDateFilterHandler={searchDateFilterHandler}
                setSelectedDeviceType={setDevice}
                setSelectedHttpStatusCode={setHttpStatusCode}
                filter={{
                  storyType: { visibility: false },
                  dateRange: { visibility: true },
                  user: { visibility: false },
                  category: { visibility: false },
                  createdBy: { visibility: false },
                  Button: { visibility: false },
                  dateTimeRange: { visibility: false },
                }}
              />
            </Grid>
          </Grid>

          <DataGrid
            autoHeight
            getRowId={row => row._id}
            columns={columns}
            rows={errorLogsListResponse?.data ?? []}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            paginationMode='server'
            onPageChange={(_, pageNo) => {
              setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
            }}
            rowCount={errorLogsListResponse?.totalData}
            disableRowSelectionOnClick
          />
        </Stack>
      </CardContent>
    </Card>
  );
}

export default ErrorLogList;