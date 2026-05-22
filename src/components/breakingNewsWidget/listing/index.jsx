import { Button, Card, CardContent, CardHeader, Grid, Stack } from '@mui/material'

import { useBreakingNewsWiget } from './useBreakingNewsWiget'
import SearchTextField from 'src/components/common/SearchTextField'
import { DataGrid } from '@mui/x-data-grid'
import { makeStyles } from '@mui/styles'
import { SAVE_MODE } from 'src/utils/Constants'
import UpsertBreakingNewsWidget from '../upsert'
import { RepublicDialog } from '../../common/republicDialog'

const useStyles = makeStyles({
  pinkRow: {
    '& .MuiDataGrid-row:nth-child(-n+3)': {
      backgroundColor: 'lightpink',
      fontWeight: 'bold',
      color: '#000000'
    }
  }
})

const BreakingNewsWidget = props => {
  const { breakingNewsType } = props

  const classes = useStyles()

  const {
    breakingNewsResponse,

    handleUpsert,

    searchValue,
    setSearchValue,
    handleSearch,
    loadingTable,

    shouldDelete,
    handleDeleteBreakingNews,

    columns,

    paginationModel,
    setPaginationModel,

    selectedBreakingNewsMode,
    handleUpsertModalClose,

    selectedBreakingNewInfo,

    getBreakingNews,

    handleFailureWhileDelete,

    newsTranslation
  } = useBreakingNewsWiget(props)

  return (
    <>
      <Card>
        <CardHeader
          title={`${newsTranslation?.[breakingNewsType?.translationKey]?.listing?.title}`}
          action={
            <Button
              size='large'
              variant='contained'
              color='success'
              onClick={() => {
                handleUpsert(SAVE_MODE.CREATE)
              }}
            >
              {newsTranslation?.action?.create}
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
                    handleSearch(event.target.value)
                  }}
                  clearSearch={() => {
                    setSearchValue('')
                  }}
                />
              </Grid>
            </Grid>

            <DataGrid
              loading={loadingTable}
              className={classes.pinkRow}
              autoHeight
              rows={breakingNewsResponse?.data ?? []}
              columns={columns}
              disableRowSelectionOnClick
              pageSizeOptions={[10, 25, 50]}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              paginationMode='server'
              getRowId={row => row._id}
              rowCount={breakingNewsResponse?.totalData}
              sx={{ '& .MuiDataGrid-columnHeaders': { borderRadius: 0 } }}
            />
          </Stack>
        </CardContent>
      </Card>
      <UpsertBreakingNewsWidget
        key={selectedBreakingNewInfo?._id}
        mode={selectedBreakingNewsMode}
        breakingNewsType={breakingNewsType}
        selectedBreakingNewInfo={selectedBreakingNewInfo}
        handleClose={handleUpsertModalClose}
        getBreakingNews={getBreakingNews}
      />
      {/* <BreakingNewsComponent
        breakingNewsType={breakingNewsType}
        lastActionTimestamp={lastActionTimestamp}
        onAction={createBreakingNews}
      /> */}

      <RepublicDialog
        title={'Are you sure, You want to delete breaking news?'}
        positiveLabel='Yes'
        open={shouldDelete}
        positiveProperties={{ disabled: false }}
        negativeLabel='No'
        handleNegative={() => {
          handleFailureWhileDelete()
        }}
        handlePositive={() => {
          handleDeleteBreakingNews()
        }}
        onResponseFailed={() => {
          handleFailureWhileDelete()
        }}
        handleClose={() => {
          handleFailureWhileDelete()
        }}
        description={'This action will delete the breaking news permanently'}
      />
    </>
  )
}

export default BreakingNewsWidget
