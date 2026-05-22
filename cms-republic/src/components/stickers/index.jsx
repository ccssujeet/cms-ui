import { Button, Card, CardContent, CardHeader, Grid } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import useStickers from './useStickers'
import SearchTextField from '../common/SearchTextField'
import { SAVE_MODE } from 'src/utils/Constants'
import UpsertSticker from './upsertModal'
import { MODULE } from 'src/translations/constants'

const Stickers = props => {
  const {
    mode,
    setMode,

    stickers,
    loading,
    columns,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,

    handleClose,

    selectedSticker,
    getStickers,

    stickerAndPrefixTransaltion
  } = useStickers(props)

  return (
    <Card>
      <CardHeader
        title={stickerAndPrefixTransaltion?.[MODULE.sticker]?.listing?.title}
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
              rows={stickers?.data ?? []}
              paginationModel={paginationModel}
              pageSizeOptions={[]}
              onPaginationModelChange={setPaginationModel}
              paginationMode='server'
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              rowCount={stickers?.totalData}
              disableRowSelectionOnClick
            />
          </Grid>
        </Grid>
      </CardContent>
      <UpsertSticker
        mode={mode}
        handleClose={handleClose}
        selectedSticker={selectedSticker}
        getStickers={getStickers}
      />
    </Card>
  )
}

export default Stickers
