import useCategoryManager from './useCategoryManager'
import { Button, CardContent, CardHeader, Stack, Typography, Grid, Card } from '@mui/material'
import { CATEGORY_TYPE } from './Constants'
import SearchTextField from '../../common/SearchTextField'
import { DataGrid } from '@mui/x-data-grid'
import UpsertCategoryManager from '../upsertCategory'
import SelectStatus from 'src/components/common/selectStatus'
import SelectCategoryLevel from 'src/components/common/selectCategoryLevel'
import ChangeTemplateModal from 'src/components/common/modals/changeTemplate'

const CategoryManager = props => {
  const {
    loading,

    columns,
    categoryDetails,

    categoryListResponse,

    paginationModel,
    setPaginationModel,
    initialPagination,

    searchValue,
    setSearchValue,
    handleSearch,

    mode,
    setMode,

    openUpsertModal,

    selectedCategory,
    setSelectedCategory,

    setStatus,
    status,

    getCategoriesListResponse,

    categoryTranslation,

    changeTemplateModel,
    setChangeTemplateModel,
    handleChangeTemplateModalClose,
    editPageDetails,
    setEditPageDetails
  } = useCategoryManager(props)

  return (
    <>
      <Card>
        <CardHeader
          title={categoryTranslation?.listing?.title}
          action={
            <Button
              fullWidth
              size='large'
              color='success'
              disabled={!selectedCategory?.level}
              onClick={() => {
                openUpsertModal()
              }}
              variant='contained'
            >
              {categoryTranslation?.action?.create}
            </Button>
          }
        />
        <CardContent>
          <Grid container spacing={5}>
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

            <Grid item xs={2}>
              <SelectStatus
                value={status}
                onChange={e => {
                  setStatus(e.target.value)
                }}
              />
            </Grid>

            <Grid item xs={2}>
              <SelectCategoryLevel
                value={selectedCategory.level}
                onChange={e => {
                  setSelectedCategory(CATEGORY_TYPE?.[e.target.value])
                  setPaginationModel(initialPagination)
                }}
              />
            </Grid>
            <Grid item xs={12}>
              {categoryListResponse?.data?.length > 0 || loading ? (
                <DataGrid
                  loading={loading}
                  autoHeight
                  rows={categoryListResponse?.data ?? []}
                  columns={columns}
                  disableRowSelectionOnClick
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  paginationMode='server'
                  getRowId={row => row?._id}
                  rowCount={categoryListResponse?.totalData}
                />
              ) : (
                <Typography variant='h6' display={'flex'} justifyContent={'center'} p={10}>
                  No {selectedCategory?.type} created, Please create one.
                </Typography>
              )}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <UpsertCategoryManager
        mode={mode}
        setMode={setMode}
        upsertCategoryType={selectedCategory}
        categoryDetails={categoryDetails}
        getCategoriesListResponse={getCategoriesListResponse}
      />

      <ChangeTemplateModal pageDetails={editPageDetails} mode={changeTemplateModel} setMode={setChangeTemplateModel} handleModalClose={handleChangeTemplateModalClose} getPageList={getCategoriesListResponse} />

    </>
  )
}

export default CategoryManager
