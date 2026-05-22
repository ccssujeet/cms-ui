import { useEffect, useState } from 'react'
import { IconButton, Switch } from '@mui/material'
import Box from '@mui/material/Box'
import Icon from '../../../@core/components/icon'
import useDebounce from 'src/utils/UseDebounce'
import { toast } from 'react-hot-toast'
import { GET_DISCLAIMER, UPSERT_DISCLAIMER } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'
import moment from 'moment'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'
import { useRouter } from 'next/router'

const useDisclaimerManager = () => {
  const initialPagination = { page: 0, pageSize: 10 }

  // ** hooks
  const router = useRouter()

  // ** States
  const [disclaimerResponse, setDisclaimerResponse] = useState()
  const [paginationModel, setPaginationModel] = useState(initialPagination)
  const [searchValue, setSearchValue] = useState('')
  const [loadingTable, setLoadingTable] = useState(false)

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const disclaimerTranslation = useTranslation(MODULE.disclaimerManager)

  // ** Variables
  const tableColumnTranslation = disclaimerTranslation?.listing?.tableColumn

  const columns = [
    {
      flex: 0.2,
      minWidth: 250,
      field: 'title',
      headerName: tableColumnTranslation?.title,
      renderCell: ({ row }) => {
        return <div>{row?.title}</div>
      }
    },
    {
      flex: 0.2,
      minWidth: 230,
      field: 'createdAt',
      headerName: tableColumnTranslation?.createdAt,
      dataType: 'date',
      renderCell: ({ row }) => {
        return <>{moment(row.createdAt, 'YYYY-MM-DD HH:mm:ss').format('DD-MM-YYYY')}</>
      }
    },

    {
      flex: 0.1,
      minWidth: 80,
      field: 'isActive',
      headerName: tableColumnTranslation?.status,
      renderCell: params => {
        return (
          <Switch
            checked={params.row.isActive}
            onChange={event => {
              handleDisclaimerToggle(params.row._id, !params.row.isActive)
            }}
          />
        )
      }
    },

    {
      flex: 0.1,
      minWidth: 230,
      sortable: false,
      field: 'actions',
      headerName: tableColumnTranslation?.action,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            onClick={() => {
              router.push(`${PATH.DISCLAIMER_LIST}/${row?._id}`)
            }}
          >
            <Icon icon='mdi:pencil-outline' />
          </IconButton>
        </Box>
      )
    }
  ]

  // ** Methods
  const handleSearch = value => {
    setSearchValue(value)
  }

  const handleDisclaimerToggle = (id, status) => {
    const responseHandler = {
      onResponseSuccess(response) {
        const updatedBreakingNewList = disclaimerResponse?.data?.map(datum =>
          datum._id === response?.data?._id ? response?.data : datum
        )

        setDisclaimerResponse(prevValue => ({ ...prevValue, data: updatedBreakingNewList }))
        toast.success('Disclaimer updated successfully')
      }
    }

    const payload = {
      isActive: status
    }
    putApiCall(UPSERT_DISCLAIMER(id), payload, responseHandler)
  }

  let getDisclaimerDetails = () => {
    setLoadingTable(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setDisclaimerResponse(response.data)

        setLoadingTable(false)
      }
    }
    getApiCall(
      GET_DISCLAIMER({ search: searchValue, page: paginationModel.page, pageSize: paginationModel.pageSize }),
      responseHandler
    )
  }

  // ** Hooks
  useEffect(() => {
    getDisclaimerDetails()
  }, [paginationModel])

  useEffect(() => {
    if (paginationModel?.page !== 0) {
      setPaginationModel({ ...paginationModel, page: 0 })
    } else {
      getDisclaimerDetails()
    }
  }, [debouncedSearch])

  return {
    columns,
    loadingTable,

    setDisclaimerResponse,
    disclaimerResponse,

    paginationModel,
    setPaginationModel,
    initialPagination,

    searchValue,
    setSearchValue,
    handleSearch,

    router,

    disclaimerTranslation
  }
}

export default useDisclaimerManager
