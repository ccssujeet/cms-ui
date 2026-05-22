import { Icon } from "@iconify/react"
import { Stack, Typography } from "@mui/material"
import { useConfirm } from "material-ui-confirm"
import { useEffect, useState } from "react"
import { DELETE_PLAYER, GET_PLAYERS } from "src/services/http/EndPoints"
import { deleteApiCall, getApiCall } from "src/services/http/HttpClient"
import { SAVE_MODE } from "src/utils/Constants"

const usePlayerManager = () => {

    // ** States
    const [mode, setMode] = useState()
    const [searchValue, setSearchValue] = useState('')
    const [selectedPlayer, setSelectedPlayer] = useState()
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
    const [players, setPlayers] = useState()
    const [loading, setLoading] = useState(false)
    const [refreshPlayerList, setRefreshPlayerList] = useState()

    // ** Custom hooks
    const confirm = useConfirm()

    // ** Variables
    const columns = [
        {
            flex: 1,
            minWidth: 200,
            field: 'playerId',
            headerName: 'Player ID',
            valueGetter: params => params?.value
        },
        {
            flex: 1,
            type: 'dateTime',
            minWidth: 120,
            field: 'createdAt',
            headerName: 'Created At',
            valueGetter: params => new Date(params?.value)
        },
        {
            flex: 1,
            type: 'dateTime',
            minWidth: 120,
            field: 'updatedAt',
            headerName: 'Updated At',
            valueGetter: params => new Date(params?.value)
        },
        {
            flex: 1,
            minWidth: 80,
            field: 'status',
            headerName: 'Status',
            renderCell: params => {
                if (params?.value) {
                    return <Icon icon='flat-color-icons:ok' fontSize={25} />
                }

                return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
            }
        },
        {
            flex: 1,
            minWidth: 80,
            type: 'actions',
            headerName: 'Actions',
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            setSelectedPlayer(params?.row)
                            setMode(SAVE_MODE.UPDATE)
                        }}
                        cursor={'pointer'}
                        icon={'line-md:edit-twotone'}
                        fontSize={25}
                        padding={10}
                    />

                    <Icon
                        onClick={() => {
                            confirmDeleteActionHandler(params?.row)
                        }}
                        cursor={'pointer'}
                        icon={'ic:twotone-delete'}
                        fontSize={25}
                        padding={10}
                    />
                </Stack>
            ]
        }
    ]

    // ** Methods

    const confirmDeleteActionHandler = playerInfo => {
        confirm({
            description: (
                <Typography variant='subtitle1'>
                    {`This action will delete Player Id - ${playerInfo?.playerId ?? playerInfo?._id} permanently.`}{' '}
                </Typography>
            )
        })
            .then(() => {
                deletePlayer(playerInfo)
            })
            .catch(() => { })
    }


    const getPlayers = () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setPlayers(response?.data ?? [])
                setLoading(false)
            },
            onResponseFailed(error) {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        getApiCall(GET_PLAYERS(paginationModel?.page + 1, paginationModel?.pageSize), responseHandler)
    }

    const deletePlayer = playerInfo => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess() {
                getPlayers()
                setLoading(false)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        deleteApiCall(DELETE_PLAYER(playerInfo?._id), responseHandler)
    }

    // ** Hooks
    useEffect(() => {
        getPlayers()
    }, [paginationModel, refreshPlayerList])

    return {
        loading,
        players,

        columns,

        mode,
        setMode,

        searchValue,
        setSearchValue,

        paginationModel,
        setPaginationModel,

        selectedPlayer,
        setSelectedPlayer,

        refreshPlayerList,
        setRefreshPlayerList
    }
}

export default usePlayerManager