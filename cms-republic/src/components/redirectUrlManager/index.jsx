import { Button, Card, CardContent, CardHeader, Grid, Stack } from "@mui/material"
import { DataGrid } from "@mui/x-data-grid"
import { SAVE_MODE } from "src/utils/Constants"
import SearchTextField from "../common/SearchTextField"
import useRedirectUrlListing from "./useRedirectUrlListing"
import UpsertRedirectUrlModal from "./upsertModal"

const RedirectUrlListing = () => {

    const {
        loading,

        columns,

        mode,
        setMode,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        redirectingList,

        setSelectedRedirectUrl,
        selectedRedirectUrl,


        getRedirectingUrls

    } = useRedirectUrlListing()

    return (
        <>
            <Card>
                <CardHeader
                    title={'Redirecting Url List'}
                    action={
                        <Button size='large' variant='contained' color='success' onClick={() => {
                            setSelectedRedirectUrl(null)
                            setMode(SAVE_MODE.CREATE)
                        }}>
                            Add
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
                        </Grid>

                        <DataGrid
                            loading={loading}
                            autoHeight
                            getRowId={row => row?._id}
                            columns={columns || []}
                            rows={redirectingList?.data ?? []}
                            paginationModel={paginationModel}
                            onPaginationModelChange={setPaginationModel}
                            paginationMode="server"
                            onPageChange={(_, pageNo) => {
                                setPaginationModel(prevValue => ({ ...prevValue, page: pageNo }));
                            }}
                            rowCount={redirectingList?.pagination?.totalPlayers}
                            disableRowSelectionOnClick
                        />

                    </Stack>
                </CardContent>
            </Card>

            <UpsertRedirectUrlModal
                mode={mode}
                selectedRedirectUrl={selectedRedirectUrl}
                handleClose={() => {
                    getRedirectingUrls()
                    setSelectedRedirectUrl(null)
                    setMode(undefined)
                }}
            />
        </>
    )
}

export default RedirectUrlListing