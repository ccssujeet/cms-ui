import { Button, Card, CardContent, CardHeader, Grid, Stack } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import SearchTextField from 'src/components/common/SearchTextField'
import { SAVE_MODE } from 'src/utils/Constants'
import DocumentUpsertModal from '../upsertModal'
import useDocumentListModal from './useDocumentListModal'

const DocumentListing = () => {
  const {
    documentResponse,
    columns,

    paginationModel,
    setPaginationModel,

    handleEditDocument,

    searchValue,
    setSearchValue,

    getDocumentList,
    saveMode,

    documentDetails,

    handleUpsertDocumentModalClose,

    companyTranslation
  } = useDocumentListModal()


  return (
    <>
      <Card>
        <CardHeader
          title={companyTranslation?.listing?.title}
          action={
            <Button
              size='large'
              variant='contained'
              color='success'
              onClick={() => handleEditDocument(undefined, SAVE_MODE.CREATE)}
            >
              {companyTranslation?.action?.create}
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
              rows={documentResponse?.data ?? []}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              paginationMode='server'
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              rowCount={documentResponse?.totalData}
              disableRowSelectionOnClick
            />
          </Stack>
        </CardContent>
      </Card>

      <DocumentUpsertModal
        mode={saveMode}
        handleUpsertDocumentModalClose={handleUpsertDocumentModalClose}
        documentDetails={documentDetails}
        getDocumentList={getDocumentList}
      />
    </>
  )
}

export default DocumentListing
