import { Button, Card, CardContent, CardHeader, Grid, Stack } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import SearchTextField from 'src/components/common/SearchTextField'
import usePlaylistManager from './usePlaylistManager'
import PlayListUpsertModal from '../upsertModal'
import { SAVE_MODE, STORY_TYPE } from 'src/utils/Constants'

const PlayListManager = () => {
  const {
    playlistResponse,
    columns,

    paginationModel,
    setPaginationModel,

    handleEditPlaylist,

    searchValue,
    setSearchValue,

    getPlayList,
    saveMode,

    playlistDetails,

    handleUpsertPlaylistModalClose,

    playlistTranslation
  } = usePlaylistManager()

  return (
    <>
      <Card>
        <CardHeader
          title={playlistTranslation?.listing?.title}
          action={
            <Button
              size='large'
              variant='contained'
              color='success'
              onClick={() => handleEditPlaylist(undefined, SAVE_MODE.CREATE)}
            >
              {playlistTranslation?.action?.create}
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
              <Grid item xs={9.5} display={'flex'} justifyContent={'end'}></Grid>
            </Grid>

            <DataGrid
              autoHeight
              getRowId={row => row._id}
              columns={columns}
              rows={playlistResponse?.data ?? []}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              paginationMode='server'
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              rowCount={playlistResponse?.totalData}
              disableRowSelectionOnClick
            />
          </Stack>
        </CardContent>
      </Card>

      <PlayListUpsertModal
        mode={saveMode}
        handleUpsertPlaylistModalClose={handleUpsertPlaylistModalClose}
        playlistDetails={playlistDetails}
        storyType={STORY_TYPE.VIDEO}
        getPlayList={getPlayList}
      />
    </>
  )
}

export default PlayListManager
