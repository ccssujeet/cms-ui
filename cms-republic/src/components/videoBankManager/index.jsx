import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { Box, Button, Card, CardContent, CardHeader, Grid, Stack, Typography } from '@mui/material'
import CardWithImage from 'src/components/cards/CardWithImage'
import SearchTextField from 'src/components/common/SearchTextField'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import RepublicSpinner from '../common/spinner'
import { isNonEmptyArray } from 'src/utils'
import useVideoBankManager, { VIDEO_BANK_MODE } from './useVideoBankManager'
import VideoUploadDialog from './VideoUploadModal'
import { REQUEST_TYPE } from 'src/utils/Constants'

const VideoBankManager = props => {
  const { mode, multiple, pickedVideo, setPickedVideo,  pickedVideos, setPickedVideos, customFooter } = props

  const {
    videoBankListResponse,

    handleLoadMore,
    handleModalConfirm,

    handleSearch,

    searchValue,
    setSearchValue,

    openDialog, setOpenDialog, existingVideoDetails, setExistingVideoDetails,

    openMode,
    setOpenMode,

    loading,

    videoBankTranslation,

  } = useVideoBankManager()

  const LoadingButton = props => {
    const { loading = false, onClick, visibility } = props

    if (visibility) {
      return (
        <Button
          variant='contained'
          onClick={onClick}
          endIcon={<Icon icon={loading ? 'eos-icons:three-dots-loading' : 'mdi:arrow-bottom'} />}
          sx={{ width: 'fit-content', alignSelf: 'center', borderRadius: 10 }}
        >
          {loading ? 'Loading' : 'Load More'}
        </Button>
      )
    }

    return <></>
  }

  // Handle dialog open/close
  const handleOpen = (openMode, videoDetails = null) => {
    setOpenMode(openMode);
    if (openMode === REQUEST_TYPE.UPDATE && videoDetails) {
      setExistingVideoDetails(videoDetails);
    }
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setExistingVideoDetails(null);
  }

  const handleUpload = (fileDetails) => {
    handleModalConfirm(fileDetails, openMode);
    handleClose(); // Close the dialog after upload
  };

  return (
    <>
      <Card>
        <CardHeader title={videoBankTranslation?.listing?.title} />
        <CardContent>
          <Stack direction={'column'} spacing={5} justifyContent={'space-between'}>
            <Grid container gap={2}>
              <Grid item xs={2.5}>
                <SearchTextField
                  value={searchValue}
                  onChange={handleSearch}
                  clearSearch={() => {
                    setSearchValue('')
                  }}
                />
              </Grid>
              <Grid item xs={8.5} display={'flex'} gap={'4px'} justifyContent={'end'}>
                <Button
                  size='large'
                  variant='contained'
                  color='success'
                  onClick={() => {
                    handleOpen(REQUEST_TYPE.SAVE);
                  }}
                >
                  Add Video
                </Button>
              </Grid>
            </Grid>
            <Grid container spacing={2}>
              {isNonEmptyArray(videoBankListResponse?.data)
                ? videoBankListResponse?.data?.map((video, index) => {
                  return (
                    <Grid item key={index} xs={2}>
                      <CardWithImage
                        isInProgress={video?.status !== 'READY'}
                        isSelective={mode === VIDEO_BANK_MODE.SELECTION}
                        image={`${getRuntimeEnv('NEXT_PUBLIC_IMAGE_DOMAIN_URL')}${video?.thumbnail}`}
                        title={video?.title || video?.fileName}
                        handleClick={() => {
                          handleOpen(REQUEST_TYPE.UPDATE, video)
                        }}
                        checked={
                          multiple
                            ? pickedVideos?.findIndex(eachImage => eachImage._id === video._id) !== -1
                            : video?._id === pickedVideo?._id
                        }
                        videoId={video?.mediaId}
                        timestamp={video?.createdAt}
                        handleCheckboxOnChange={() => {
                          if (multiple) {
                            const currentIndex = pickedVideos?.findIndex(eachImage => eachImage._id === video._id)

                            const newPicked = [...pickedVideos]

                            if (currentIndex === -1) {
                              newPicked.push(video)
                            } else {
                              newPicked.splice(currentIndex, 1)
                            }
                            setPickedVideos(newPicked)
                          } else {
                            setPickedVideo(video)
                          }
                        }}
                      />
                    </Grid>
                  )
                })
                : !loading && (
                  <Box
                    width={'100%'}
                    height={'100%'}
                    display={'flex'}
                    alignItems={'center'}
                    justifyContent={'center'}
                  >
                    <Typography variant='h4'>Sorry, we couldn't find any results</Typography>
                  </Box>
                )}
            </Grid>

            {/* Load more button */}
            <LoadingButton
              loading={loading}
              onClick={handleLoadMore}
              visibility={
                (loading || isNonEmptyArray(videoBankListResponse?.data)) &&
                !videoBankListResponse?.isLastPage
              }
            />
            {customFooter}
          </Stack>
        </CardContent>
      </Card>
      <RepublicSpinner open={loading} />
      <VideoUploadDialog open={openDialog} onClose={handleClose} mode={openMode} onUpload={handleUpload} existingVideoDetails={existingVideoDetails} />
    </>
  )
}

export default VideoBankManager
