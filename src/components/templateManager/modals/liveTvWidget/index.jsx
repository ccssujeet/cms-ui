import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography
} from '@mui/material'
import _ from 'lodash'
import { Controller } from 'react-hook-form'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import useLiveTvWidgetModal from './useLiveTvWidgetModal'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import CommonFields from '../commonFields'
import { REPUBLIC_LOGO_PATH } from 'src/utils/Constants'
import CancelIcon from '@mui/icons-material/Cancel'

const LiveTVWidgetModal = props => {
  const { open, mode, handleClose, liveTvDetails } = props

  const {
    formFields,

    control,
    errors,
    handleSubmit,
    onSubmit,

    mediaModalType,
    pickedMedia,
    setMediaModalType,
    setPickedMedia,

    setSelectedVideoField,

    addLiveTvStreamHandler,
    removeLiveTvStreamHandler,

    liveTvListEndRef,

    videoUploadHandler,
    updateLiveTvFormFields,

    translation
  } = useLiveTvWidgetModal(props)

  const selectedWidgetTranslation = translation?.[liveTvDetails?.widgetType?.type]

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${selectedWidgetTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(liveTvDetails?.title)}`}
          </Stack>
          <IconButton size='small' onClick={handleClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Card>
            <CardContent>
              <form noValidate>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <Card>
                      <CardHeader
                        title={
                          <Typography sx={{ color: 'red', fontWeight: 600 }}>
                            {selectedWidgetTranslation?.section?.sectionInfo}
                          </Typography>
                        }
                      />
                      <CardContent>
                        <Grid container spacing={5}>
                          <CommonFields
                            control={control}
                            errors={errors}
                            formFields={formFields}
                            visibility={liveTvDetails}
                          />
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={12}>
                    <Divider sx={{ py: 5 }}>
                      <Chip label='Live TV' />
                    </Divider>
                  </Grid>
                  {liveTvDetails?.widgetType?.multiple && (
                    <Grid item xs={12} display={'flex'} direction={'row'} justifyContent={'end'}>
                      <Button
                        variant='contained'
                        color='info'
                        onClick={() => {
                          if (addLiveTvStreamHandler) {
                            addLiveTvStreamHandler(formFields?.liveTvInfo?.length ?? 0)
                          }
                        }}
                      >
                        {selectedWidgetTranslation?.action?.addMore}
                      </Button>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Grid container sx={{ flexWrap: 'nowrap', overflow: 'auto' }}>
                      {formFields?.liveTvInfo?.map((eachLiveTvInfo, liveTvInfoIndex) => {
                        const liveTvQueue = liveTvInfoIndex + 1

                        return (
                          <Grid key={liveTvInfoIndex} item xs={12} sx={{ minWidth: '30%', width: '30%' }}>
                            <Card sx={{ padding: 5 }}>
                              <CardHeader
                                title={`${selectedWidgetTranslation?.section?.liveTv} ${liveTvQueue}`}
                                action={
                                  liveTvQueue > 3 ? (
                                    <IconButton aria-label='settings'>
                                      <CancelIcon
                                        onClick={() => {
                                          removeLiveTvStreamHandler(eachLiveTvInfo)
                                        }}
                                      />
                                    </IconButton>
                                  ) : null
                                }
                              />

                              <Grid container spacing={5}>
                                {pickedMedia?.video && (
                                  <>
                                    <Grid item xs={12}>
                                      <FormControl fullWidth>
                                        <Controller
                                          name={`${eachLiveTvInfo?.name}${liveTvInfoIndex}`}
                                          control={control}
                                          rules={eachLiveTvInfo?.rules}
                                          render={() => (
                                            <img
                                              alt='video'
                                              width={250}
                                              style={{ aspectRatio: '16/9' }}
                                              src={eachLiveTvInfo?.value?.image ?? REPUBLIC_LOGO_PATH}
                                            />
                                          )}
                                        />
                                        {errors[`${eachLiveTvInfo?.name}${liveTvInfoIndex}`] && (
                                          <FormHelperText sx={{ color: 'error.main' }}>
                                            {errors[`${eachLiveTvInfo?.name}${liveTvInfoIndex}`]?.message}
                                          </FormHelperText>
                                        )}
                                      </FormControl>
                                    </Grid>
                                    <Grid item xs={12}>
                                      <Button
                                        disabled={eachLiveTvInfo?.disabled}
                                        onClick={() => {
                                          setSelectedVideoField({
                                            name: `${eachLiveTvInfo?.name}${liveTvInfoIndex}`,
                                            index: liveTvInfoIndex
                                          })
                                          setMediaModalType(MediaModalModeType.VIDEO)
                                        }}
                                        variant='outlined'
                                      >
                                        {selectedWidgetTranslation?.action?.chooseVideo}
                                      </Button>
                                    </Grid>
                                  </>
                                )}
                                {eachLiveTvInfo?.fields
                                  ?.filter?.(eachField => eachField?.visibility)
                                  ?.map((eachField, fieldIndex) => {
                                    return (
                                      <Grid key={`${eachField?.name}`} item xs={12}>
                                        <FormControl fullWidth>
                                          <Controller
                                            name={`${eachField?.name}${liveTvInfoIndex}`}
                                            control={control}
                                            rules={eachField?.rules}
                                            render={({ field: { onChange } }) => (
                                              <TextField
                                                {...eachField?.textFieldProps}
                                                value={eachField?.value}
                                                disabled={eachField?.disabled}
                                                label={eachField?.display}
                                                onChange={event => {
                                                  updateLiveTvFormFields(
                                                    event.target.value,
                                                    liveTvInfoIndex,
                                                    fieldIndex
                                                  )
                                                  onChange(event)
                                                }}
                                                error={Boolean(errors[`${eachField?.name}${liveTvInfoIndex}`])}
                                              />
                                            )}
                                          />
                                          {errors[`${eachField?.name}${liveTvInfoIndex}`] && (
                                            <FormHelperText sx={{ color: 'error.main' }}>
                                              {errors[`${eachField?.name}${liveTvInfoIndex}`]?.message}
                                            </FormHelperText>
                                          )}
                                        </FormControl>
                                      </Grid>
                                    )
                                  })}
                              </Grid>
                            </Card>
                          </Grid>
                        )
                      })}
                      <div ref={liveTvListEndRef} />
                    </Grid>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </DialogContent>

        <MediaModal
          mode={mediaModalType}
          handleClose={() => {
            setMediaModalType(false)
          }}
          handleUpload={videoUploadHandler}
          pickedMedia={pickedMedia}
          setPickedMedia={setPickedMedia}
        />

        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)} type='submit' color={'secondary'} variant='contained' sx={{ mt: 5 }}>
            {selectedWidgetTranslation?.action?.[mode?.key]}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default LiveTVWidgetModal
