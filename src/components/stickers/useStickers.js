import { useEffect, useState } from 'react'
import { GET_STICKERS } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Stack } from '@mui/material'
import useDebounce from 'src/utils/UseDebounce'
import { SAVE_MODE } from 'src/utils/Constants'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const useStickers = props => {
  // ** Props
  const {} = props

  // ** States
  const [loading, setLoading] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [searchValue, setSearchValue] = useState('')
  const [stickers, setStickers] = useState()
  const [mode, setMode] = useState()
  const [selectedSticker, setSelectedSticker] = useState()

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
              setSelectedSticker(row)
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
    setSelectedSticker()
  }

  const getStickers = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setStickers(response?.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    getApiCall(GET_STICKERS('', paginationModel.page, paginationModel.pageSize, 0, searchValue), responseHandler)
  }

  // ** Hooks
  useEffect(() => {
    getStickers()
  }, [paginationModel, debouncedSearch])

  return {
    mode,
    setMode,

    stickers,

    loading,

    columns,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,

    handleClose,

    selectedSticker,
    getStickers,

    stickerAndPrefixTransaltion
  }
}

export default useStickers
