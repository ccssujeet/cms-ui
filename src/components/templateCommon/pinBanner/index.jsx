
import React from 'react'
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
  TextField
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import { Controller } from 'react-hook-form'
import CancelIcon from '@mui/icons-material/Cancel'
import usePinBannerWidgetModal from './usePinBannerWidgetModel'
import CommonFields from 'src/components/templateManager/modals/commonFields'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import { InputTypes, REPUBLIC_LOGO_PATH } from 'src/utils/Constants'

const PinBanner = (props) => {
  const { open, mode, widgetDetails } = props

  const { pinBannerTranslation, ref, resetFormFieldsCloseModal, control, errors, formFields, handleSubmit, onSubmit, addBannerHandler, removeBannerHandler,
    updateBannerFormFields, pickedMedia, setPickedMedia, mediaModalType, setMediaModalType, selectedVideoField,
    setSelectedVideoField, imageUploadHandler } = usePinBannerWidgetModal(props)

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${pinBannerTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(pinBannerTranslation?.title)}`}
          </Stack>
          <IconButton
            size='small'
            onClick={() => { resetFormFieldsCloseModal() }}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Card>
            <CardContent>
              <form noValidate>
                <Grid container spacing={5}>
                  <CommonFields
                    control={control}
                    errors={errors}
                    formFields={formFields}
                    visibility={widgetDetails}
                  />

                  <Grid item xs={12}>
                    <Divider sx={{ py: 5 }}>
                      <Chip label={pinBannerTranslation?.section?.banner} />
                    </Divider>
                  </Grid>
                  <Grid item xs={12} display={'flex'} direction={'row'} justifyContent={'end'}>
                    <Button
                      variant='contained'
                      color='info'
                      onClick={() => {
                        if (addBannerHandler) {
                          addBannerHandler()
                        }
                      }}
                    >
                      {pinBannerTranslation?.action?.addMore}
                    </Button>
                  </Grid>

                  <Grid item xs={12}>
                    <Grid container sx={{ flexDirection: 'column', flexWrap: 'nowrap', overflow: 'auto' }}>
                      {formFields?.bannerInfo?.map((eachBanner, index) => {
                        const bannerQueue = index + 1

                        return (
                          <Grid key={index} item xs={12}>
                            <Card sx={{ padding: 5 }}>
                              <CardHeader
                                title={`${pinBannerTranslation?.section?.banner} ${bannerQueue}`}
                                action={
                                  bannerQueue > 1 ? (
                                    <IconButton aria-label='settings'>
                                      <CancelIcon
                                        onClick={() => {
                                          if (removeBannerHandler) {
                                            removeBannerHandler(eachBanner)
                                          }
                                        }}
                                      />
                                    </IconButton>
                                  ) : null
                                }
                              />

                              <Grid container spacing={5}>

                                {eachBanner.fields
                                  ?.filter?.((eachField => eachField?.visibility && eachField?.type == InputTypes.TEXT))
                                  ?.map((eachField) => {
                                    return (
                                      <Grid key={`${eachField.name}`} item xs={6}>
                                        <FormControl fullWidth>
                                          <Controller
                                            name={`${eachField.name}${index}`}
                                            control={control}
                                            rules={eachField.rules}
                                            render={({ field: { _, onChange } }) => (
                                              <TextField
                                                {...eachField?.textFieldProps}
                                                value={eachField.value}
                                                label={eachField.display}
                                                onChange={event => {
                                                  updateBannerFormFields(event.target.value, index, `${eachField.name}`)
                                                  onChange(event)
                                                }}
                                                error={Boolean(errors[`${eachField.name}${index}`])}
                                              />
                                            )}
                                          />
                                          {errors[`${eachField.name}${index}`] && (
                                            <FormHelperText sx={{ color: 'error.main' }}>
                                              {errors[`${eachField.name}${index}`]?.message}
                                            </FormHelperText>
                                          )}
                                        </FormControl>
                                      </Grid>
                                    )
                                  })}


                                {
                                  eachBanner.fields?.filter?.(eachField => (eachField?.visibility && eachField?.type == InputTypes.IMAGE))?.map((eachField) => {
                                    return (
                                      <Grid key={eachField?.name} item xs={4}>
                                        <Grid container flexDirection={'column'} gap={5}>
                                          <Grid item xs={6} display={'flex'} flexDirection={'column'} gap={3}>
                                            <label>{eachField.display} : </label>
                                            <FormControl fullWidth>
                                              <Controller
                                                name={`${eachField?.name}${index}`}
                                                control={control}
                                                rules={`${eachField?.rules}`}
                                                render={() => (
                                                  <img
                                                    alt='image'
                                                    width={250}
                                                    style={{ aspectRatio: '16/9' }}
                                                    src={eachField?.value || REPUBLIC_LOGO_PATH}
                                                  />
                                                )}
                                              />
                                              {errors[`${eachField?.name}${index}`] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>
                                                  {errors[`${eachField?.name}${index}`]?.message}
                                                </FormHelperText>
                                              )}
                                            </FormControl>
                                          </Grid>

                                          <Grid key={`${eachField.name}`} item xs={6}>

                                            <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
                                              <Button
                                                disabled={eachField?.disabled}
                                                onClick={() => {
                                                  setSelectedVideoField({
                                                    name: `${eachField?.name}${index}`,
                                                    index: index
                                                  })
                                                  setMediaModalType(MediaModalModeType.IMAGE)
                                                }}
                                                variant='outlined'
                                              >
                                                IMAGE
                                              </Button>
                                            </Grid>
                                          </Grid>

                                        </Grid>
                                      </Grid>
                                    )
                                  })}
                                {
                                  eachBanner.fields?.filter?.(eachField => (eachField?.visibility && eachField?.type == InputTypes.VIDEO))?.map((eachField) => {
                                    return (
                                      <Grid key={eachField?.name} item xs={4}>
                                        <Grid container flexDirection={'column'} gap={5}>
                                          <Grid item xs={6} display={'flex'} flexDirection={'column'} gap={3}>
                                            <label>{eachField.display} : </label>
                                            <FormControl fullWidth>
                                              <Controller
                                                name={`${eachField?.name}${index}`}
                                                control={control}
                                                rules={`${eachField?.rules}`}
                                                render={() => (
                                                  <img
                                                    alt='video'
                                                    width={250}
                                                    style={{ aspectRatio: '16/9' }}
                                                    src={eachField?.value?.image || REPUBLIC_LOGO_PATH}
                                                  />
                                                )}
                                              />
                                              {errors[`${eachField?.name}${index}`] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>
                                                  {errors[`${eachField?.name}${index}`]?.message}
                                                </FormHelperText>
                                              )}
                                            </FormControl>
                                          </Grid>

                                          <Grid key={`${eachField.name}`} item xs={6}>

                                            <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
                                              <Button
                                                disabled={eachField?.disabled}
                                                onClick={() => {
                                                  setSelectedVideoField({
                                                    name: `${eachField?.name}${index}`,
                                                    index: index
                                                  })
                                                  setMediaModalType(MediaModalModeType.VIDEO)
                                                }}
                                                variant='outlined'
                                              >
                                                VIDEO
                                              </Button>
                                            </Grid>
                                          </Grid>
                                        </Grid>
                                      </Grid>
                                    )
                                  })}
                              </Grid>
                            </Card>
                          </Grid>
                        )
                      })}
                      <div ref={ref} />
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
          handleUpload={imageUploadHandler}
          pickedMedia={pickedMedia}
          setPickedMedia={setPickedMedia}
        />


        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
            {pinBannerTranslation?.action?.[mode?.key]}
          </Button>
        </DialogActions>

      </Dialog>
    </>
  )
}

export default PinBanner