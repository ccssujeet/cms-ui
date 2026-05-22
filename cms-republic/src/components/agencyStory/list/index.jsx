import useAgencyStoryList from './useAgencyStoryList'
import { Grid } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

const AgencyStoryListing = props => {
  const { loading, agencyStoryListResponse, columns, paginationModel, setPaginationModel } = useAgencyStoryList(props)

  return (
    <Grid container spacing={5}>
      <DataGrid
        loading={loading}
        autoHeight
        getRowId={row => row.id}
        columns={columns}
        rowHeight={100}
        rows={agencyStoryListResponse?.data ?? []}
        paginationModel={paginationModel}
        pageSizeOptions={[]}
        onPaginationModelChange={setPaginationModel}
        paginationMode='server'
        onPageChange={(_, pageNo) => {
          setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
        }}
        rowCount={agencyStoryListResponse?.pagination?.total}
        disableRowSelectionOnClick
      />
    </Grid>
  )
}

export default AgencyStoryListing
