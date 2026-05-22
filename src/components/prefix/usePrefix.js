import { useEffect, useState } from 'react'
import { getApiCall } from 'src/services/http/HttpClient'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Stack } from '@mui/material'
import useDebounce from 'src/utils/UseDebounce'
import { SAVE_MODE } from 'src/utils/Constants'
import { GET_PREFIXES } from 'src/services/http/EndPoints'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const usePrefix = () => {
  // ** States
  const [loading, setLoading] = useState()
  const [prefixes, setPrefixes] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [searchValue, setSearchValue] = useState('')
  const [mode, setMode] = useState()
  const [selectedPrefix, setSelectedPrefix] = useState()

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const stickerAndPrefixTransaltion = useTranslation(MODULE.stickerAndPrefix)

  // ** Variables
  const tableColumnTranslation = stickerAndPrefixTransaltion?.tableColumn

  const columns = [
    {
      flex: 1,
      field: 'name',
      headerName: tableColumnTranslation?.title
    },

    {
      flex: 1,
      type: 'dateTime',
      minWidth: 120,
      field: 'updatedAt',
      headerName: tableColumnTranslation?.updatedAt,
      valueGetter: params => new Date(params.value)
    },
    {
      flex: 1,
      type: 'dateTime',
      minWidth: 120,
      field: 'createdAt',
      headerName: tableColumnTranslation?.createdAt,
      valueGetter: params => new Date(params.value)
    },
    {
      flex: 1,
      field: 'published',
      headerName: tableColumnTranslation?.publish,
      renderCell: ({ row }) => {
        if (row.published == 1) {
          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 1,
      field: '_id',
      type: 'actions',
      headerName: tableColumnTranslation?.action,
      getActions: ({ row }) => [
        <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
          <Icon
            icon='line-md:edit-twotone'
            onClick={() => {
              setSelectedPrefix(row)
              setMode(SAVE_MODE.UPDATE)
            }}
            style={{ fontSize: '25px', cursor: 'pointer' }}
          />
        </Stack>
      ]
    }
  ]

  // ** Methods
  const handleClose = () => {
    setMode()
    setSelectedPrefix()
  }

  const getPrefixes = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setPrefixes(response?.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    getApiCall(
      GET_PREFIXES({ page: paginationModel.page, size: paginationModel.pageSize, search: searchValue }),
      responseHandler
    )
  }

  // ** Hooks
  useEffect(() => {
    getPrefixes()
  }, [paginationModel, debouncedSearch])

  return {
    mode,
    setMode,

    prefixes,

    loading,

    columns,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,

    handleClose,

    selectedPrefix,
    getPrefixes,

    stickerAndPrefixTransaltion
  }
}

export default usePrefix
