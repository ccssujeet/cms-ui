import { Box, Card, Stack, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import useStoryList from './useStoryList'
import CommentModal from './commentModal'
import NotifcationUpsertModal from 'src/components/notificationManager/upsertNotificationManager'
import { SAVE_MODE } from 'src/utils/Constants'
import { toast } from 'react-hot-toast'
import RepublicSpinner from 'src/components/common/spinner'
import RedirectModal from './redirectModal'
import PreviewDialog from './previewModal'
import { generateAspectRatioImageURL } from 'src/utils'

const StoryList = props => {
  const { hideColumns } = props

  const {
    loading,
    columns,
    storiesReponse,

    paginationModel,
    setPaginationModel,

    selectedStory,
    saveMode,

    commentModalCloseHandler,

    setSortedOrder,

    notificaitonModal,
    setNotificationModal,

    selectedStoryForUnpublish,

    redirectUrl,

    performUnpublishStory,
    statusCodeList,

    selectedStatusCode,
    setSelectedStatusCode,

    resetUnpublishModalStates,

    redirectUrlErrorMsg,
    handleRedirectUrlChange,

    socialSharePreviewModalVisibility,
    setSocialSharePreviewModalVisibility,

    sharingPlatforms,
    setSocialSharingPlatform,

    performSocialShareUpdate
  } = useStoryList(props)

  const handleSortModelChange = (newSortModel) => {
    setSortedOrder(newSortModel?.[0]?.sort);
  };

  const previewData = {
    platform: "Facebook",
    siteUrl: selectedStory?.redirect_url || selectedStory?.categoryFullUrl || 'republicworld.com',
    title: selectedStory?.mid_heading || selectedStory?.small_heading || '',
    description: selectedStory?.summary || selectedStory?.short_description || '',
    images: [generateAspectRatioImageURL(selectedStory?.images)], // Replace with actual URLs
    socialSharing: selectedStory?.social_sharing,
    setSocialSharingPlatform: setSocialSharingPlatform,
    sharingPlatforms: sharingPlatforms
  };

  return (
    <Card>
      <Stack direction={'column'} gap={5}>
        {storiesReponse?.data?.length !== 0 && (
          <Box sx={{ maxWidth: '100%', overflowX: 'auto', border: '1px solid #8c8d9c' }}> {/* Scrollable container */}
            <DataGrid
              loading={loading}
              autoHeight
              rowHeight={130}
              getRowId={row => row?._id}
              columns={columns.filter(eachColumn => !(hideColumns ?? []).includes(eachColumn.field))}
              rows={storiesReponse?.data ?? []}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              paginationMode='server'
              sortingMode="server"
              onPageChange={(_, pageNo) => {
                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
              }}
              rowCount={storiesReponse?.totalData}
              disableRowSelectionOnClick
              onSortModelChange={handleSortModelChange}
            />
          </Box>
        )}

        {storiesReponse?.data?.length === 0 && (
          <Typography display={'flex'} alignSelf={'center'} variant='h6' m={40}>
            No story found
          </Typography>
        )}
      </Stack>

      <CommentModal mode={saveMode} storyDetails={selectedStory} handleClose={commentModalCloseHandler} />
      {
        notificaitonModal &&
        <NotifcationUpsertModal
          notificationDetails={
            {
              title: selectedStory?.mid_heading || selectedStory?.small_heading || '',
              description: selectedStory?.summary || selectedStory?.short_description || '',
            }
          }
          allowTypeChange={true}
          open={notificaitonModal}
          mode={notificaitonModal ? SAVE_MODE.CREATE : undefined}
          handleModalClose={() => {
            setNotificationModal(false)
          }}
          onSucccess={() => {
            toast.success('Notification Sent', { position: 'top-center' })
          }}
        />
      }

      <RedirectModal
        selectedStoryForUnpublish={selectedStoryForUnpublish}
        redirectUrl={redirectUrl}
        redirectUrlErrorMsg={redirectUrlErrorMsg}
        performUnpublishStory={performUnpublishStory}
        statusCodeList={statusCodeList}
        selectedStatusCode={selectedStatusCode}
        setSelectedStatusCode={setSelectedStatusCode}
        resetUnpublishModalStates={resetUnpublishModalStates}
        handleRedirectUrlChange={handleRedirectUrlChange}
      />

      <PreviewDialog
        open={socialSharePreviewModalVisibility}
        title="Social Media Preview & Share"
        previewData={previewData}
        onClose={() => setSocialSharePreviewModalVisibility(false)}
        positiveLabel="Share"
        positiveProperties={{ disabled: sharingPlatforms?.every((eachItem) => !eachItem?.checked) }}
        negativeLabel="Cancel"
        onPositive={() => { performSocialShareUpdate(selectedStory) }}
        onNegative={() => setSocialSharePreviewModalVisibility(false)}
      />

      <RepublicSpinner open={loading} />
    </Card>
  )
}

export default StoryList
