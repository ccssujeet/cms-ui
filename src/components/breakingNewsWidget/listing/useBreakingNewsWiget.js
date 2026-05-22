// ** Icon Imports
import Icon from 'src/@core/components/icon'

import { IconButton, Stack, Switch } from '@mui/material'
import { useEffect, useState } from 'react'
import { GET_BREAKING_NEWS, UPDATE_BREAKING_NEWS } from 'src/services/http/EndPoints'
import { deleteApiCall, getApiCall, putApiCall } from 'src/services/http/HttpClient'
import { SAVE_MODE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'
import ElapsedTimeChip from '../Components/ElapsedTime'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

export const useBreakingNewsWiget = props => {
  // ** Props
  const { breakingNewsType } = props

  // ** States
  const [searchValue, setSearchValue] = useState()
  const [selectedBreakingNewsMode, setSelectedBreakingNewsMode] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [selectedBreakingNewInfo, setSelectedBreakingNewInfo] = useState()
  const [breakingNewsResponse, setBreakingNewsResponse] = useState()
  const [loadingTable, setLoadingTable] = useState(true)
  const [lastActionTimestamp, setLastActionTimestamp] = useState(Date.now())
  const [shouldDelete, setShouldDelete] = useState(false)
  const [deleteBreakingId, setDeleteBreakingId] = useState(null)

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const newsTranslation = useTranslation(MODULE.newsManagement)

  // ** Variables
  const columns = [
    {
      flex: 1,
      minWidth: 200,
      field: 'subTitle',
      headerName: newsTranslation?.tableColumn?.title,
      renderCell: params => {
        if (params?.value) {
          return params.value
        }

        return <Icon cursor={'pointer'} icon={'octicon:dash-16'} fontSize={25} padding={10} />
      }
    },
    {
      flex: 0.5,
      minWidth: 120,
      field: 'validityDate',
      headerName: newsTranslation?.tableColumn?.validity,
      renderCell: params => <ElapsedTimeChip createdAt={params.row.validityDate} isActive={params.row.isActive} />
    },
    {
      flex: 0.1,
      minWidth: 80,
      field: 'isActive',
      headerName: newsTranslation?.tableColumn?.status,
      renderCell: params => {
        const breakingNewsId = params.id

        return (
          <Switch
            checked={params.value}
            onChange={event => {
              handleBreakingNewsStatusToggle(breakingNewsId, event?.target?.checked)
            }}
          />
        )
      }
    },
    {
      flex: 0.1,
      minWidth: 80,
      field: 'isDeleted',
      headerName: newsTranslation?.tableColumn?.delete,
      renderCell: params => {
        return (
          <IconButton
            size='small'
            onClick={() => {
              setShouldDelete(true)
              setDeleteBreakingId(params?.id)
            }}
          >
            <Icon icon='material-symbols:delete-outline' />
          </IconButton>
        )
      }
    },
    {
      flex: 0.1,
      minWidth: 80,
      field: '_id',
      headerName: newsTranslation?.tableColumn?.edit,
      type: 'actions',
      getActions: params => [
        <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
          <Icon
            onClick={() => {
              handleUpsert(SAVE_MODE.UPDATE, params?.row)
            }}
            cursor={'pointer'}
            icon={'line-md:edit-twotone'}
            fontSize={25}
            padding={10}
          />
        </Stack>
      ]
    }
  ]

  //   Methods
  const handleUpsertModalClose = () => {
    setSelectedBreakingNewsMode(undefined)
    setSelectedBreakingNewInfo(undefined)
  }

  const createBreakingNews = () => {
    setLastActionTimestamp(Date.now())
  }

  const handleSearch = searchText => {
    setSearchValue(searchText)
  }

  //   Handles updation and creation both
  const handleUpsert = (mode, editInfo, editStatus) => {
    if (mode === SAVE_MODE.CREATE) {
      setSelectedBreakingNewsMode(SAVE_MODE.CREATE)
      setSelectedBreakingNewInfo(undefined)
    } else if (mode === SAVE_MODE.UPDATE) {
      setSelectedBreakingNewsMode(SAVE_MODE.UPDATE)
      setSelectedBreakingNewInfo(editInfo)
    }
  }

  const getBreakingNews = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setBreakingNewsResponse(response.data)
        setLoadingTable(false)
      }
    }
    getApiCall(
      GET_BREAKING_NEWS(breakingNewsType?.paramValue, paginationModel.page, paginationModel.pageSize, searchValue),
      responseHandler
    )
  }

  const handleBreakingNewsUpdation = updatedBreakingNewsResponseObject => {
    const updatedBreakingNewList = breakingNewsResponse?.data?.map(datum =>
      datum._id === updatedBreakingNewsResponseObject?._id ? updatedBreakingNewsResponseObject : datum
    )

    setBreakingNewsResponse(prevValue => ({ ...prevValue, data: updatedBreakingNewList }))
  }

  const updateStateAfterDelete = breakingNews => {
    const updatedBreakingNewList = breakingNewsResponse?.data?.filter(datum => {
      if (datum._id !== breakingNews?._id) {
        return datum
      }
    })
    setBreakingNewsResponse(prevValue => ({ ...prevValue, data: updatedBreakingNewList }))
  }

  const handleBreakingNewsStatusToggle = (breakingNewsId, status) => {
    const responseHandler = {
      onResponseSuccess(response) {
        handleBreakingNewsUpdation(response?.data)
        setLoadingTable(false)
      }
    }

    const payload = {
      ...(status ? { validityDate: new Date(Date.now() + 30 * 60 * 1000).toUTCString() } : {}),
      isActive: status
    }

    putApiCall(UPDATE_BREAKING_NEWS(breakingNewsId), payload, responseHandler)
  }

  const handleFailureWhileDelete = () => {
    setShouldDelete(false)
    setDeleteBreakingId(false)
    setLoadingTable(false)
  }

  const handleDeleteBreakingNews = () => {
    setLoadingTable(true)

    const responseHandler = {
      onResponseSuccess(response) {
        updateStateAfterDelete(response?.data)
        setLoadingTable(false)
        setShouldDelete(false)
        setDeleteBreakingId(false)
      },
      onResponseError() {
        handleFailureWhileDelete()
      },
      onResponseFailed() {
        handleFailureWhileDelete()
      }
    }

    deleteApiCall(UPDATE_BREAKING_NEWS(deleteBreakingId), responseHandler)
  }

  useEffect(() => {
    if (paginationModel) {
      getBreakingNews()
    }
  }, [paginationModel, debouncedSearch])

  return {
    breakingNewsResponse,

    searchValue,
    setSearchValue,
    handleSearch,

    handleUpsert,

    columns,

    paginationModel,
    setPaginationModel,
    loadingTable,

    createBreakingNews,
    lastActionTimestamp,
    setLastActionTimestamp,

    selectedBreakingNewsMode,
    handleUpsertModalClose,

    selectedBreakingNewInfo,
    handleFailureWhileDelete,

    shouldDelete,
    setShouldDelete,

    handleDeleteBreakingNews,

    getBreakingNews,

    newsTranslation
  }
}
