import CancelIcon from '@mui/icons-material/Cancel'
import { Button, Checkbox, Chip, Divider, FormControlLabel, IconButton, Stack, Typography } from '@mui/material'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Grid from '@mui/material/Grid'
import { GridContextProvider, GridDropZone, GridItem } from 'react-grid-dnd'
import { RepublicSnackBar } from 'src/components/common/RepublicSnackBar'
import RepublicSpinner from 'src/components/common/spinner'
import { IMAGE_BANK_ACTIONS, IMAGE_TYPE_OPTIONS } from 'src/components/ImageBankManager/constants'
import { MODULE } from 'src/translations/constants'
import { convertDecimalToTime, isNonEmptyArray } from 'src/utils'
import { IMAGE_ASPECT_RATIO, SAVE_MODE, UPLOAD_TYPE } from 'src/utils/Constants'
import ImageCropModal from '../../ImageBankManager/CropImageTool/ImageCropModal'
import { STORY_STATUS } from '../utils'
import BannerImage from './BannerImage'
import MediaFormCard from './MediaFormCard'
import { MediaModal, MediaModalModeType } from './mediaModal'
import { useMedia } from './useMedia'
import ImageUploadModal from 'src/components/ImageBankManager/ImageUploadModal'

const Media = props => {
  const { writePageFormDetails } = props

  const {
    loading,
    mediaConfig,
    userId,

    control,
    errors,
    watch,
    handleSubmit,

    nextPage,
    saveAsDraft,
    quickPublishStoryDetails,

    handleMediaModalClose,
    handleMediaUpload,
    handleMediaRemove,

    mediaModalType,
    setMediaModalType,

    pickedMedia,
    setPickedMedia,

    setReplacementImageRatio,

    cropImageFile,
    cropImageHandler,
    cropModalCloseHandler,
    handleCroppedImageSuccess,

    croppedImages,

    goToPreviousPage,

    error,
    closeError,

    mediaPageConfig,
    onPickedImagesMediaChange,

    mediaList,
    handleMediaUploadFromSystem,

    handleBannerImageFromSystem,

    removePickedVideo,
    dragAndDropHandler,

    isCopyMediaDetails,
    setIsCopyMediaDetails,

    storyWritingTranslation,
    handleInputChange,

    imageCaptionValues,

    checkFormChanges,

    resetLocallyStoredFormDetails,

    getRootProps,
    getInputProps,

    files,
    setFiles,

    validateOnBulkUpload,
    setValidateOnBulkUpload
  } = useMedia(props)

  const actionsTranslation = storyWritingTranslation?.[MODULE.creation]?.action
  const sectionTranslation = storyWritingTranslation?.section

  const formFieldChanged = checkFormChanges()

  return (
    <>
      <form onSubmit={handleSubmit(nextPage)}>
        <Grid container spacing={5}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <Divider>
                      <Chip label={mediaPageConfig?.title(sectionTranslation)} />
                    </Divider>
                    <Stack spacing={5} direction={'row'}>

                      {mediaPageConfig?.chooseBannerImage?.imageBank?.visibility &&
                        (
                          <Button
                            sx={{ width: 'fit-content' }}
                            variant='outlined'
                            component='span'
                            onClick={() => {
                              setReplacementImageRatio(undefined)
                              setMediaModalType(MediaModalModeType.IMAGE)
                            }}
                          >
                            {actionsTranslation?.chooseBannerImage}
                          </Button>
                        )}

                      {mediaPageConfig?.chooseBannerImage?.system?.visibility &&
                        (
                          <Button sx={{ width: 'fit-content' }} variant='outlined' color='primary' component='span' {...getRootProps({ className: 'dropzone' })}>
                            {actionsTranslation.chooseBannerImageFromSystem}
                            <input
                              {...getInputProps()}
                              hidden
                            />
                          </Button>
                        )}
                    </Stack>
                  </Grid>
                  {croppedImages && (
                    <Grid item xs={12}>
                      <Grid container spacing={1} display={'flex'} flexWrap={'nowrap'} overflow={'auto'}>
                        {Object.keys(croppedImages)
                          ?.filter(aspectRatio => Object.keys(IMAGE_ASPECT_RATIO).includes(aspectRatio)) // excluding file object from the list
                          ?.map((ratio, index) => {
                            return (
                              <BannerImage
                                key={ratio}
                                index={index}
                                ratioObject={IMAGE_ASPECT_RATIO[ratio]}
                                cropImageHandler={cropImageHandler}
                                eachFile={croppedImages[ratio]}
                                control={control}
                                errors={errors}
                                croppedImages={croppedImages}
                                mediaPageConfig={mediaPageConfig}
                                setMediaModalType={setMediaModalType}
                                setReplacementImageRatio={setReplacementImageRatio}
                                translation={storyWritingTranslation}
                                imageCaptionValues={imageCaptionValues[ratio]}
                                onInputChange={handleInputChange}
                                disableFields={isCopyMediaDetails && index > 0}
                              />
                            )
                          })}
                      </Grid>
                    </Grid>
                  )}
                  {croppedImages && (
                    <Grid item xs={12}>
                      <FormControlLabel
                        label={'Copy for all images (Auto fill remaining fields)*'}
                        control={
                          <Checkbox
                            checked={isCopyMediaDetails}
                            onChange={(event) => {
                              setIsCopyMediaDetails(event.target.checked)
                            }}
                          />
                        }
                      />
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Grid container spacing={5}>
              {mediaPageConfig?.multipleMediaSection?.visibility && (
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Divider sx={{ mb: 5 }}>
                        <Chip label={mediaPageConfig?.multipleMediaSection?.title(sectionTranslation)} />
                      </Divider>
                      <Grid container spacing={5}>
                        <Grid item xs={12}>
                          <Grid container gap={5}>
                            {mediaPageConfig?.multipleMediaSection?.multipleImages?.imageBank?.visibility && (
                              <Grid item xs={2}>
                                <Button
                                  fullWidth
                                  variant='outlined'
                                  component='span'
                                  onClick={() => {
                                    setMediaModalType(MediaModalModeType.IMAGES)
                                  }}
                                >
                                  {actionsTranslation?.chooseImages}
                                </Button>
                              </Grid>
                            )}
                            {mediaPageConfig?.multipleMediaSection?.multipleVideos?.visibility && (
                              <Grid item xs={2}>
                                <Button
                                  fullWidth
                                  variant='outlined'
                                  component='span'
                                  onClick={() => {
                                    setMediaModalType(MediaModalModeType.VIDEOS)
                                  }}
                                >
                                  {actionsTranslation?.chooseVideos}
                                </Button>
                              </Grid>
                            )}
                            {mediaPageConfig?.multipleMediaSection?.multipleImages?.system?.visibility && (
                              <Grid item xs={2.5}>
                                <Button fullWidth variant='outlined' color='primary' component='label'>
                                  {actionsTranslation.chooseImagesFromSystem}
                                  <input
                                    multiple
                                    type='file'
                                    accept='image/*'
                                    onChange={file => {
                                      handleMediaUploadFromSystem(file)
                                    }}
                                    hidden
                                  />
                                </Button>
                              </Grid>
                            )}
                          </Grid>
                        </Grid>

                        {isNonEmptyArray(mediaList) && (
                          <Grid item xs={12}>
                            <GridContextProvider onChange={dragAndDropHandler}>
                              <GridDropZone
                                boxesPerRow={2}
                                rowHeight={mediaPageConfig?.multipleMediaSection?.cardHeight}
                                style={{
                                  height:
                                    mediaPageConfig?.multipleMediaSection?.cardHeight * Math.ceil(mediaList.length / 2)
                                }}
                              >
                                {mediaList?.map((eachMediaDetails, index) => {
                                  return (
                                    <GridItem
                                      key={eachMediaDetails?.uuid ?? eachMediaDetails?.id ?? eachMediaDetails?._id}
                                    >
                                      <div className='grid-item'>
                                        <MediaFormCard
                                          index={index}
                                          control={control}
                                          errors={errors}
                                          watch={watch}
                                          eachMediaDetails={eachMediaDetails}
                                          mediaPageConfig={mediaPageConfig}
                                          handleMediaRemove={handleMediaRemove}
                                          cropImageHandler={cropImageHandler}
                                          onPickedImagesMediaChange={onPickedImagesMediaChange}
                                          translation={storyWritingTranslation}
                                          storyType={writePageFormDetails?.story_type}
                                        />
                                      </div>
                                    </GridItem>
                                  )
                                })}
                              </GridDropZone>
                            </GridContextProvider>
                          </Grid>
                        )}
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              )}
            </Grid>
          </Grid>

          {mediaPageConfig?.video?.visibility && (
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Grid container spacing={5}>
                    {/* Select Videos section */}
                    <Grid item xs={12}>
                      <Divider>
                        <Chip label='Video Section' />
                      </Divider>
                      <Button
                        variant='outlined'
                        component='span'
                        onClick={() => {
                          setMediaModalType(MediaModalModeType.VIDEO)
                        }}
                      >
                        {actionsTranslation?.chooseVideo}
                      </Button>
                    </Grid>
                    {pickedMedia?.video && (
                      <Grid key={pickedMedia?.video?.id} item xs={12} sm={4}>
                        <Card>
                          <CardHeader
                            title={pickedMedia?.video?.source_url ? "Added Video URL" : pickedMedia?.video?.name}
                            action={
                              <IconButton aria-label='settings'>
                                <CancelIcon
                                  onClick={() => {
                                    removePickedVideo()
                                  }}
                                />
                              </IconButton>
                            }
                          />
                          <CardContent>
                            {
                              pickedMedia?.video?.source_url ?
                                <Grid container spacing={3}>
                                  <Grid item xs={12}>
                                    <Typography fontWeight={600} variant='subtitle1'>Video URL: {pickedMedia?.video?.source_url}</Typography>
                                  </Grid>
                                  {
                                    pickedMedia?.video?.image && <Grid item xs={12}>
                                      <img
                                        width={'100%'}
                                        aspectRatio={'16/9'}
                                        src={pickedMedia?.video?.image ?? pickedMedia?.video?.thumbnail}
                                        alt={pickedMedia?.video?.name || 'video_thumbnail'}
                                      />
                                    </Grid>
                                  }

                                  <Grid item xs={12} display={'flex'}>
                                    <Typography fontWeight={600} variant='subtitle1'>Type: {pickedMedia?.video?.type}</Typography>
                                  </Grid>
                                  <Grid item xs={12} display={'flex'}>
                                    <Typography fontWeight={600} variant='subtitle1'>Player ID: {pickedMedia?.video?.playerId ?? "Not Selected"}</Typography>
                                  </Grid>
                                </Grid>
                                : <Grid container spacing={3}>
                                  <Grid item xs={12}>
                                    <img
                                      width={'100%'}
                                      aspectRatio={'16/9'}
                                      src={pickedMedia?.video?.image ?? pickedMedia?.video?.thumbnail}
                                      alt={pickedMedia?.video?.name || 'video_thumbnail'}
                                    />
                                  </Grid>
                                  <Grid item xs={6} display={'flex'} justifyContent={'center'} alignItems={'center'}>
                                    <Typography fontWeight={600} variant='subtitle1'>Video ID: {pickedMedia?.video?.id}</Typography>
                                  </Grid>
                                  <Grid item xs={6} display={'flex'} justifyContent={'center'} alignItems={'center'}>
                                    <Typography fontWeight={600} variant='subtitle1'>Duration: {convertDecimalToTime(pickedMedia?.video?.duration)}</Typography>
                                  </Grid>
                                </Grid>
                            }
                          </CardContent>
                        </Card>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Grid container spacing={5}>
                  {mediaPageConfig?.actions?.saveAsDraft?.visibility &&
                    mediaConfig?.actions(writePageFormDetails, userId)?.saveAsDraft?.visibility && (
                      <Grid item xs={2}>
                        <Button fullWidth variant='contained' type='button' color='secondary' onClick={saveAsDraft}>
                          {actionsTranslation?.saveAsDraft}
                        </Button>
                      </Grid>
                    )}

                  <Grid item xs={1.5}>
                    <Button fullWidth type='button' color='primary' variant='contained' onClick={goToPreviousPage}>
                      {actionsTranslation?.previous}
                    </Button>
                  </Grid>

                  <Grid item xs={2}>
                    <Button fullWidth type='submit' variant='contained' color='success'>
                      {mediaPageConfig?.actions?.save?.display(actionsTranslation)}
                    </Button>
                  </Grid>

                  {
                    (writePageFormDetails?._id?.length ?? 0) > 0 && writePageFormDetails?.status === STORY_STATUS.PUBLISH &&
                    <Grid item xs={2}>
                      <Button fullWidth type='button' variant='contained' color='warning' onClick={() => {
                        handleSubmit(quickPublishStoryDetails)()
                      }}>
                        Quick Publish
                      </Button>
                    </Grid>
                  }

                  {formFieldChanged && (
                    <Grid item xs={2}>
                      <Button
                        fullWidth
                        variant='outlined'
                        color='secondary'
                        onClick={() => {
                          resetLocallyStoredFormDetails()
                        }}
                      >
                        Reset
                      </Button>
                    </Grid>
                  )}

                  {formFieldChanged && (
                    <Grid item xs={4}>
                      <Typography variant='h6' color='error'>
                        *You have a few unsaved changes.
                      </Typography>
                    </Grid>
                  )}

                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </form>
      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleMediaUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
        imageTypeOptions={Object.values(IMAGE_TYPE_OPTIONS)?.filter(option => option?.value !== IMAGE_TYPE_OPTIONS.SINGLE.value)}
        allowedAction={[IMAGE_BANK_ACTIONS.ADD_MULTIPLE_IMAGES, IMAGE_BANK_ACTIONS.ADD_GIF]}
      />

      <ImageUploadModal
        saveMode={files?.length > 0 ? SAVE_MODE.CREATE : undefined}
        isSelective={false}
        uploadType={UPLOAD_TYPE.IMAGES}
        handleClose={() => {
          setFiles([])
        }}
        handleConfirm={handleBannerImageFromSystem}
        files={files}
        setFiles={setFiles}
        validateOnBulkUpload={validateOnBulkUpload}
        setValidateOnBulkUpload={setValidateOnBulkUpload}
        uploadImageDetailsLoader={loading}
      />

      <ImageCropModal
        file={cropImageFile?.file}
        aspectRatio={cropImageFile?.ratio}
        cropModalCloseHandler={cropModalCloseHandler}
        handleCropedImageSuccess={handleCroppedImageSuccess}
      />

      <RepublicSnackBar open={error?.visibility} message={error?.message} severity={'error'} handleClose={closeError} />
      <RepublicSpinner open={loading} />
    </>
  )
}

export default Media
