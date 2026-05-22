import { Button, Card, CardContent, CardHeader, Grid, Stack } from "@mui/material"
import useSponsorManager from "./useSponsorManager"
import SponsorUpsertModal from "./upsertModal"
import SearchTextField from "../common/SearchTextField"
import { DataGrid } from "@mui/x-data-grid"
import { SAVE_MODE } from "src/utils/Constants"
import RepublicSpinner from "../common/spinner"

const SponsorManager = () => {

    // ** Custom Hooks
    const {
        loading,

        columns,

        sponsorManagerTranslation,

        selectedSponsor,
        setSelectedSponsor,

        saveMode,
        setSaveMode,

        setRefreshSponsorList,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        sponsorListResponse
    } = useSponsorManager()

    return (
        <>
            <Card>
                <CardHeader title={sponsorManagerTranslation?.title} />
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
                            <Grid item xs={9.5} display={'flex'} justifyContent={'end'}>
                                <Button size='medium' variant='contained' color='success' onClick={() => {
                                    setSaveMode(SAVE_MODE.CREATE)
                                }}>
                                    {sponsorManagerTranslation?.listing?.action?.create || "Create"}
                                </Button>
                            </Grid>
                        </Grid>

                        <DataGrid
                            loading={loading}
                            autoHeight
                            getRowId={row => row._id}
                            columns={columns}
                            rows={sponsorListResponse?.data ?? []}
                            paginationModel={paginationModel}

                            // onPaginationModelChange={setPaginationModel}
                            paginationMode='server'
                            onPageChange={(_, pageNo) => {
                                setPaginationModel(prevValue => ({ ...prevValue, pageNo: pageNo }))
                            }}
                            rowCount={sponsorListResponse?.totalData}
                            disableRowSelectionOnClick
                        />
                    </Stack>
                </CardContent>
            </Card>

            <SponsorUpsertModal
                setRefreshSponsorList={setRefreshSponsorList}
                selectedSponsor={selectedSponsor}
                mode={saveMode}
                onClose={() => {
                    setSelectedSponsor(undefined)
                    setSaveMode(undefined)
                }}
            />

            <RepublicSpinner open={loading} />
        </>
    )
}

export default SponsorManager