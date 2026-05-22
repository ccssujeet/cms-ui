import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControl,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  Stack,
  Typography
} from '@mui/material'
import SearchTextField from 'src/components/common/SearchTextField'
import Grid from '@mui/material/Grid'
import { DataGrid } from '@mui/x-data-grid'
import PageManagerCreateModal from '../create'
import usePageManagerList from './usePageManagerList'
import { PAGE_TYPE, SAVE_MODE } from 'src/utils/Constants'
import SelectCategoryLevel from 'src/components/common/selectCategoryLevel'
import ChangeTemplateModal from 'src/components/common/modals/changeTemplate'
import { pageManagerConfig } from '../Constants'


const PageManagerList = () => {
  const {
    loading,

    columns,

    pageListResponse,

    mode,
    setMode,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,
    handleSearch,

    handleModalClose,

    getPageList,

    pageType,
    setPageType,

    level,
    setLevel,

    handleChangeTemplateModalClose,

    changeTemplateModel,
    setChangeTemplateModel,
    editPageDetails,
    setEditPageDetails,

    pageManagerTranslation,
    commonFieldsTranslation,

    role
  } = usePageManagerList()

  return (
    <>
      <Card>
        <CardHeader
          title={pageManagerTranslation?.listing?.title}
          action={
            pageManagerConfig(role)?.listing?.allowPageCreation &&
            <Button size='large' variant='contained' color='success' onClick={() => setMode(SAVE_MODE.CREATE)}>
              Create a new page
            </Button>
          }
        />
        <CardContent>
          {pageListResponse !== undefined ? (
            <Stack direction={'column'} gap={5}>
              <Grid container spacing={5} alignItems={'center'}>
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
                <Grid item xs={3}>
                  <FormControl fullWidth>
                    <InputLabel>{commonFieldsTranslation?.pageType}</InputLabel>
                    <Select
                      name={'pageType'}
                      label={commonFieldsTranslation?.pageType}
                      value={pageType}
                      onChange={event => {
                        setPageType(event.target.value)
                        setLevel('')
                      }}
                    >
                      {Object.values(PAGE_TYPE).map(page => (
                        <MenuItem key={page.value} value={page}>
                          {page.display}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                {pageType === PAGE_TYPE.CATEGORY && (
                  <Grid item xs={3}>
                    <SelectCategoryLevel
                      value={level}
                      onChange={event => {
                        setLevel(event.target.value)
                      }}
                    />
                  </Grid>
                )}
              </Grid>

              <Grid container spacing={5}>
                <Grid item xs={12}>
                  {pageListResponse?.data?.length ? (
                    <>
                      <DataGrid
                        loading={loading}
                        autoHeight
                        getRowId={row => row?._id}
                        columns={columns}
                        rows={pageListResponse?.data ?? []}
                        paginationModel={paginationModel}
                        onPaginationModelChange={setPaginationModel}
                        paginationMode='server'
                        onPageChange={(_, pageNo) => {
                          setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
                        }}
                        rowCount={pageListResponse?.totalData ?? 0}
                        disableRowSelectionOnClick
                      />
                    </>
                  ) : (
                    <Box
                      width={'100%'}
                      height={'100%'}
                      display={'flex'}
                      p={50}
                      alignItems={'center'}
                      justifyContent={'center'}
                    >
                      <Typography variant='h6' display={'flex'} justifyContent={'center'} pt={10}>
                        Please create a Page, as none currently exists.
                      </Typography>
                    </Box>
                  )}
                </Grid>
              </Grid>
            </Stack>
          ) : (
            <Box sx={{ width: '100%' }}>
              <LinearProgress />
            </Box>
          )}
        </CardContent>
      </Card>
      <PageManagerCreateModal mode={mode} setMode={setMode} handleClose={handleModalClose} getPageList={getPageList} />

      <ChangeTemplateModal pageDetails={editPageDetails} mode={changeTemplateModel} setMode={setChangeTemplateModel} handleModalClose={handleChangeTemplateModalClose} getPageList={getPageList} />

    </>
  )
}

export default PageManagerList
