import { Button, Card, CardContent, CardHeader, Grid } from '@mui/material'
import SearchTextField from '../common/SearchTextField'
import { DataGrid } from '@mui/x-data-grid'
import usePrefix from './usePrefix'
import PrefixModal from './PrefixModal'
import { SAVE_MODE } from 'src/utils/Constants'
import { MODULE } from 'src/translations/constants'

const Prefix = props => {
  const {
    mode,
    setMode,

    prefixes,
    loading,
    columns,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,

    handleClose,

    selectedPrefix,
    getPrefixes,

    stickerAndPrefixTransaltion
  } = usePrefix(props)

  return (
    <Card>
      <CardHeader
        title={stickerAndPrefixTransaltion?.[MODULE.prefix]?.listing?.title}
        action={
          <Button
            variant='contained'
            size='large'
            color='success'
            onClick={() => {
              setMode(SAVE_MODE.CREATE)
            }}
          >
            {stickerAndPrefixTransaltion?.action?.create}
          </Button>
        }
      />
      <CardContent>
        <Grid container spacing={5}>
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
          <Grid item xs={12}>
            <DataGrid
              loading={loading}
              autoHeight
              getRowId={row => row?._id}
              columns={columns}
              rowHeight={100}
              rows={prefixes?.data ?? []}
              paginationModel={paginationModel}
              pageSizeOptions={[]}
              onPaginationModelChange={setPaginationModel}
              paginationMode='server'
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              rowCount={prefixes?.totalData}
              disableRowSelectionOnClick
            />
          </Grid>
        </Grid>
      </CardContent>
      <PrefixModal mode={mode} handleClose={handleClose} selectedPrefix={selectedPrefix} getPrefixes={getPrefixes} />
    </Card>
  )
}

export default Prefix
