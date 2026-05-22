import { DataGrid } from '@mui/x-data-grid'
import useNotificationList from './useNotificationList'
import NotifcationUpsertModal from '../upsertNotificationManager'

const NotificationList = props => {
  const {
    loading,

    notficationsResponse,
    columns,

    paginationModel,
    setPaginationModel,

    saveMode,

    notificationDetails,

    handleUpsertNotificationModalClose,

    getNotifications
  } = useNotificationList(props)

  return (
    <>
      <DataGrid
        loading={loading}
        rowHeight={80}
        autoHeight
        getRowId={row => row?._id}
        columns={columns?.filter(eachColumn => eachColumn?.visibility !== false)}
        rows={notficationsResponse?.data ?? []}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        paginationMode='server'
        onPageChange={(_, pageNo) => {
          setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
        }}
        rowCount={notficationsResponse?.totalData}
        disableRowSelectionOnClick
      />

      <NotifcationUpsertModal
        open={saveMode !== undefined}
        mode={saveMode}
        handleModalClose={handleUpsertNotificationModalClose}
        notificationDetails={notificationDetails}
        getNotifications={getNotifications}
      />
    </>
  )
}

export default NotificationList
