import { Card } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import useAssignStoryListing from './useAssignStoryListing'

const AssignStoryListing = props => {
  const { assignStoryListResponse, columns, paginationModel, setPaginationModel } = useAssignStoryListing({ ...props })

  return (
    <Card>
      <DataGrid
        loading={assignStoryListResponse === undefined}
        autoHeight
        getRowId={row => row._id}
        columns={columns}
        rows={assignStoryListResponse?.data?.data ?? []}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        paginationMode='server'
        onPageChange={(_, pageNo) => {
          setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
        }}
        sx={{ '& .MuiDataGrid-columnHeaders': { borderRadius: 0 } }}
        rowCount={assignStoryListResponse?.data?.totalData ?? 0}
        disableRowSelectionOnClick
      />
    </Card>
  )
}

export default AssignStoryListing
