import { Button, Card, CardContent, CardHeader, Grid, Stack } from "@mui/material"
import usePlayerManager from "./usePlayerManager"
import { SAVE_MODE } from "src/utils/Constants"
import UpsertPlayerModal from "./modal"
import SearchTextField from "src/components/common/SearchTextField"
import { DataGrid } from "@mui/x-data-grid"

const PlayerManager = () => {

    const {
        loading,
        players,
        columns,

        mode,
        setMode,

        paginationModel,
        setPaginationModel,

        selectedPlayer,
        setSelectedPlayer,

        setRefreshPlayerList
    } = usePlayerManager()

    return (
        <>
            <Card>
                <CardHeader
                    title={'Player List'}
                    action={
                        <Button size='large' variant='contained' color='success' onClick={() => {
                            setSelectedPlayer(null)
                            setMode(SAVE_MODE.CREATE)
                        }}>
                            Create Player
                        </Button>
                    }
                />
                <CardContent>
                    <Stack direction={'column'} gap={5}>
                        {/* <Grid container>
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
                        </Grid> */}

                        <DataGrid
                            loading={loading}
                            autoHeight
                            getRowId={row => row?._id}
                            columns={columns}
                            rows={players?.data ?? []}
                            paginationModel={paginationModel}
                            onPaginationModelChange={setPaginationModel}
                            paginationMode='server'
                            onPageChange={(_, pageNo) => {
                                setPaginationModel(prevValue => ({ ...prevValue, page: pageNo }))
                            }}
                            rowCount={players?.pagination?.totalPlayers}
                            disableRowSelectionOnClick
                        />
                    </Stack>
                </CardContent>
            </Card>

            <UpsertPlayerModal
                mode={mode}
                selectedPlayer={selectedPlayer}
                setRefreshPlayerList={setRefreshPlayerList}
                onClose={() => {
                    setMode(undefined)
                    setSelectedPlayer(null)
                }}
            />
        </>
    )
}

export default PlayerManager