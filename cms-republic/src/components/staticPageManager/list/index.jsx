import { Button, Card, CardContent, CardHeader, Grid, Stack } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import SearchTextField from 'src/components/common/SearchTextField'
import useStaticPageListing from "./useStaticPageListing";

const StaticPage = () => {
    const {
        columns,
        staticPageResponse,

        paginationModel,
        setPaginationModel,

        searchValue,
        setSearchValue,

        createStaticPageHandler,

        handleSearch,

        staticPageTranslation
    } = useStaticPageListing()

    const listingTranslation = staticPageTranslation?.listing
    const actionTranslation = staticPageTranslation?.action

    return (
        <Card>
            <CardHeader title={listingTranslation?.title} />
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
                        <Grid item xs={9.5} display={'flex'} justifyContent={'end'}>
                            <Button size='large' variant='contained' color='success' onClick={createStaticPageHandler}>
                                {actionTranslation?.create}
                            </Button>
                        </Grid>
                    </Grid>

                    <DataGrid
                        autoHeight
                        getRowId={row => row._id}
                        columns={columns}
                        rows={staticPageResponse?.data ?? []}
                        paginationModel={paginationModel}
                        onPaginationModelChange={setPaginationModel}
                        paginationMode='server'
                        onPageChange={(_, pageNo) => {
                            setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
                        }}
                        rowCount={staticPageResponse?.totalData}
                        disableRowSelectionOnClick
                    />
                </Stack>
            </CardContent>
        </Card>
    )
}

export default StaticPage
