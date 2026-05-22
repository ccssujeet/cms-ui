import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  TextField
} from '@mui/material'
import { Controller } from 'react-hook-form'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { REPUBLIC_LOGO_PATH } from 'src/utils/Constants'
import useUpsertMediaItemsModal from './useUpsertMediaItemsModal'
import { MediaModal, MediaModalModeType } from '../../media/mediaModal'
import { getFullImageUrl } from 'src/utils'

const UpsertMediaItemsModal = props => {
  const { open, mode, handleClose = () => {} } = props

  const {
    control,
    errors,
    handleSubmit,
    onSubmit,
    resetValues,

    mediaModalType,
    setMediaModalType,

    handleImageUpload,
    handleMediaModalClose,

    pickedMedia,
    setPickedMedia
  } = useUpsertMediaItemsModal(props)

  return (
    <Dialog
      open={open}
      maxWidth='lg'
      fullWidth
      onClose={() => {
        resetValues()
        handleClose()
      }}
    >
      <DialogTitle>
        {`${mode?.display} Media Item`}
        <IconButton
          size='small'
          onClick={() => {
            resetValues()
            handleClose()
          }}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Grid
            container
            spacing={5}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 0 }}
          >
            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name='title'
                  control={control}
                  rules={{ required: 'Title is required' }}
                  render={({ field: { value, onChange } }) => (
                    <TextField value={value} label={'Title'} onChange={onChange} error={Boolean(errors.title)} />
                  )}
                />
                {errors.title && <FormHelperText sx={{ color: 'error.main' }}>{errors.title.message}</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name='image'
                  control={control}
                  rules={{ required: 'Image is required' }}
                  render={({ field: { value } }) => {
                    return (
                      <img
                        alt='image'
                        width={250}
                        style={{ aspectRatio: '1/1' }}
                        src={value ? getFullImageUrl(value) : REPUBLIC_LOGO_PATH}
                      />
                    )
                  }}
                />
                {errors.image && <FormHelperText sx={{ color: 'error.main' }}>{errors.image.message}</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Button
                variant='outlined'
                onClick={() => {
                  setMediaModalType(MediaModalModeType.IMAGE)
                }}
              >
                Choose Image
              </Button>
            </Grid>

            <Grid item xs={1}>
              <Button type='submit' variant='contained'>
                {mode?.display}
              </Button>
            </Grid>
            <Grid item xs={1}>
              <Button
                type='reset'
                onClick={() => {
                  resetValues()
                }}
                variant='outlined'
              >
                Reset
              </Button>
            </Grid>
          </Grid>
        </form>
      </DialogContent>
      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleImageUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />
    </Dialog>
  )
}

export default UpsertMediaItemsModal
