import { IconButton, Stack, Switch, Typography } from '@mui/material'
import { useEffect, useState } from 'react'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { GET_PLAYLIST, UPSERT_PLAYLIST } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { SAVE_MODE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'

const usePlaylistManager = () => {
  // ** States
  const [saveMode, setSaveMode] = useState()
  const [searchValue, setSearchValue] = useState('')
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [playlistResponse, setPlaylistResponse] = useState()
  const [playlistDetails, setPlaylistDetails] = useState()

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const playlistTranslation = useTranslation(MODULE.playlistManager)

  const tableColumnsTranslation = playlistTranslation?.listing?.tableColumn

  // ** Variables
  const columns = [
    {
      field: 'name',
      headerName: tableColumnsTranslation?.title,
      flex: 1,
      minWidth: 200
    },
    {
      field: 'pinStories',
      headerName: tableColumnsTranslation?.videoCount,
      flex: 0.5,
      minWidth: 120,
      renderCell: params => {
        return (
          <Stack direction={'column'} alignItems={'center'}>
            <Typography> {params?.row?.pinStories?.length}</Typography>
          </Stack>
        )
      }
    },
    {
      field: 'isActive',
      headerName: tableColumnsTranslation?.status,
      flex: 0.5,
      minWidth: 120,
      renderCell: params => {
        return (
          <Switch
            checked={params.row.isActive}
            onChange={event => {
              handlePlayListStatusToggle(params.row._id, { isActive: !params.row.isActive })
            }}
          />
        )
      }
    },
    {
      field: '_id',
      headerName: tableColumnsTranslation?.action,
      flex: 0.5,
      minWidth: 120,
      renderCell: params => {
        return (
          <IconButton onClick={() => handleEditPlaylist(params.row, SAVE_MODE.UPDATE)}>
            <Icon icon='mdi:pencil-outline' />
          </IconButton>
        )
      }
    }
  ]

  const handleEditPlaylist = (playlist, mode) => {
    setPlaylistDetails(playlist)
    setSaveMode(mode)
  }

  const getPlayList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setPlaylistResponse(response?.data)
      }
    }

    getApiCall(GET_PLAYLIST(paginationModel.page, paginationModel.pageSize, searchValue), responseHandler)
  }

  const handleUpsertPlaylistModalClose = () => {
    setSaveMode(undefined)
    setPlaylistDetails(undefined)
  }

  const handlePlayListStatusToggle = (playlistId, payload) => {
    const responseHandler = {
      onResponseSuccess(_) {
        getPlayList()
      }
    }
    putApiCall(UPSERT_PLAYLIST(playlistId), payload, responseHandler)
  }

  // ** Hooks
  useEffect(() => {
    getPlayList()
  }, [paginationModel, debouncedSearch])

  return {
    playlistResponse,
    columns,

    paginationModel,
    setPaginationModel,

    handleEditPlaylist,

    searchValue,
    setSearchValue,

    getPlayList,

    playlistDetails,
    saveMode,
    setSaveMode,

    handleUpsertPlaylistModalClose,

    playlistTranslation
  }
}

export default usePlaylistManager
