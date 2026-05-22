import { IconButton, Chip } from '@mui/material'
import { useEffect, useState } from 'react'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { GET_NOTIFICATIONS } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { SAVE_MODE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'
import { NOTIFICATION_STATUS } from '../upsertNotificationManager/Constants'
import { generateAspectRatioImageURL, isNonEmptyArray } from 'src/utils'

const useNotificationList = props => {
  // ** Props
  const { status, mode, handleModalClose, searchValue, dateFilterTrigger, startDate, endDate } = props

  // ** States
  const [loading, setLoading] = useState(false)
  const [saveMode, setSaveMode] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [notficationsResponse, setNotificationsResponse] = useState()
  const [notificationDetails, setNotificationDetails] = useState()

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const notificationTranslation = useTranslation(MODULE.notification)

  const tableColumnTranslation = notificationTranslation?.listing?.tableColumn

  // ** Variables
  const columns = [
    {
      field: 'image',
      headerName: tableColumnTranslation?.image,
      flex: 1,
      maxWidth: 120,
      renderCell: ({ row }) =>
        row?.image ? <img width={'100%'} alt='icon' src={generateAspectRatioImageURL(row?.image)} /> : 'No Image'
    },
    {
      field: 'title',
      headerName: tableColumnTranslation?.title,
      flex: 1,
      minWidth: 200
    },
    {
      field: 'description',
      headerName: tableColumnTranslation?.description,
      flex: 1,
      minWidth: 200
    },
    {
      field: 'url',
      headerName: tableColumnTranslation?.url,
      flex: 1,
      minWidth: 200
    },
    {
      visibility: false,
      field: 'topic',
      headerName: tableColumnTranslation?.topic,
      flex: 1,
      minWidth: 200,
      renderCell: ({ row }) => {
        if (isNonEmptyArray(row?.topic)) {
          return row?.topic?.map((eachTopic, index) => {
            return <Chip key={index} label={eachTopic?.title || eachTopic?.topic || ''} />
          })
        }

        return <Icon icon='bi:dash' />
      }
    },
    {
      field: 'createdBy',
      headerName: 'Created By',
      flex: 1,
      minWidth: 120,
      renderCell: ({ row }) => {
        return row?.createdBy?.name || '-'
      }
    },
    {
      field: 'createdAt',
      headerName: 'Created At',
      flex: 1,
      minWidth: 120,
      renderCell: ({ row }) => {
        return new Date(row?.createdAt).toLocaleString()
      }
    },
    {
      field: 'updatedAt',
      headerName: 'Updated At',
      flex: 1,
      minWidth: 120,
      renderCell: ({ row }) => {
        return new Date(row?.updatedAt).toLocaleString()
      }
    },
    {
      field: 'status',
      headerName: tableColumnTranslation?.status,
      flex: 0.5,
      minWidth: 120,
      renderCell: ({ row }) => {
        const notificationStatus = Object.values(NOTIFICATION_STATUS).find(eachItem => eachItem?.key === row?.status)

        return <Chip label={notificationStatus?.display} color={notificationStatus?.color} />
      }
    },

    {
      visibility: status?.editable,
      field: '_id',
      headerName: tableColumnTranslation?.action,
      flex: 0.5,
      minWidth: 120,
      renderCell: params => {
        return (
          <IconButton
            onClick={() => {
              handleEditNotification(params.row, SAVE_MODE.UPDATE)
            }}
          >
            <Icon icon='mdi:pencil-outline' />
          </IconButton>
        )
      }
    }
  ]

  const handleEditNotification = (notification, mode) => {
    setNotificationDetails(notification)
    setSaveMode(mode)
  }

  const getNotifications = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setNotificationsResponse(response?.data)
        setLoading(false)
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(
      GET_NOTIFICATIONS(
        searchValue,
        paginationModel.page,
        paginationModel.pageSize,
        status?.action,
        startDate?.toISOString()?.substring(0, 10),
        endDate?.toISOString()?.substring(0, 10)
      ),
      responseHandler
    )
  }

  const handleUpsertNotificationModalClose = () => {
    setSaveMode()
    setNotificationDetails()
    handleModalClose()
  }

  // ** Hooks
  useEffect(() => {
    if (mode) {
      setSaveMode(mode)
    }
  }, [mode])

  useEffect(() => {
    getNotifications()
  }, [paginationModel, debouncedSearch, dateFilterTrigger])

  return {
    loading,

    notficationsResponse,
    columns,

    paginationModel,
    setPaginationModel,

    handleEditNotification,

    notificationDetails,
    saveMode,

    handleUpsertNotificationModalClose,

    notificationTranslation,

    getNotifications
  }
}

export default useNotificationList
