import { Button, Card, CardContent, CardHeader, Grid, Stack } from "@mui/material"
import { DataGrid } from "@mui/x-data-grid"
import UpsertHelpCenterModal from "./upsertModal"
import useHelpCenterManager from "./useHelpCenterManager"
import { SAVE_MODE } from "src/utils/Constants"
import SearchTextField from "../common/SearchTextField"

const HelpCenter = () => {

    const {
        loading,

        QnAs,

        columns,

        mode,
        setMode,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        selectedQnA,
        setSelectedQnA,

        getQnAs

    } = useHelpCenterManager()

    return (
        <>
            <Card>
                <CardHeader
                    title={'Help Center Q&A List'}
                    action={
                        <Button size='large' variant='contained' color='success' onClick={() => {
                            setSelectedQnA(null)
                            setMode(SAVE_MODE.CREATE)
                        }}>
                            Add New Q&A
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
                            rows={QnAs?.data ?? []}
                            paginationModel={paginationModel}
                            onPaginationModelChange={setPaginationModel}
                            paginationMode='server'
                            onPageChange={(_, pageNo) => {
                                setPaginationModel(prevValue => ({ ...prevValue, page: pageNo }))
                            }}
                            rowCount={QnAs?.pagination?.totalPlayers}
                            disableRowSelectionOnClick
                        />
                    </Stack>
                </CardContent>
            </Card>

            <UpsertHelpCenterModal
                mode={mode}
                selectedQnA={selectedQnA}
                handleClose={() => {
                    getQnAs()
                    setSelectedQnA(null)
                    setMode(undefined)
                }}
            />
        </>
    )
}

export default HelpCenter