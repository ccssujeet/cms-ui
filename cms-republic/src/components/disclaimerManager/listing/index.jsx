import { Button, Card, CardContent, CardHeader, Grid, Stack } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import SearchTextField from 'src/components/common/SearchTextField'
import useDisclaimerManager from './useDisclaimerManager'

const DisclaimerManager = props => {
  const {
    setSearchValue,
    searchValue,

    loadingTable,

    columns,

    router,

    paginationModel,

    setPaginationModel,

    disclaimerResponse,

    disclaimerTranslation
  } = useDisclaimerManager(props)

  return (
    <>
      <Card>
        <CardHeader
          title={disclaimerTranslation?.listing?.title}
          action={
            <Button
              fullWidth
              size='large'
              variant='contained'
              color='success'
              onClick={() => {
                router.push('/disclaimer-manager/create')
              }}
            >
              {disclaimerTranslation?.action?.create}
            </Button>
          }
        />
        <CardContent>
          <Stack direction={'column'} gap={5}>
            <Grid container>
              <Grid item xs={2.5}>
                <SearchTextField
                  value={searchValue}
                  onChange={event => {
                    setSearchValue(event.target.value)
                  }}
                  clearSearch={() => {
                    setSearchValue('')
                  }}
                />
              </Grid>
            </Grid>

            <DataGrid
              loading={loadingTable}
              autoHeight
              getRowId={row => row._id}
              columns={columns}
              rows={disclaimerResponse?.data ?? []}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              paginationMode='server'
              pageSizeOptions={[]}
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              rowCount={disclaimerResponse?.totalData}
              disableRowSelectionOnClick
              sx={{ '& .MuiDataGrid-columnHeaders': { borderRadius: 0 } }}
            />
          </Stack>
        </CardContent>
      </Card>
    </>
  )
}

export default DisclaimerManager
