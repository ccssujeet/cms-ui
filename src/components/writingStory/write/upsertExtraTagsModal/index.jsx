import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormHelperText,
    Grid,
    IconButton,
    TextField,
  } from '@mui/material'
  import { Controller } from 'react-hook-form'
  
  // ** Icon Imports
  import Icon from 'src/@core/components/icon'
  import { useUpsertExtraTagsModal } from './useUpsertExtraTagsModal'
  import { SAVE_MODE } from 'src/utils/Constants'
  
  const UpsertExtraTagsModal = props => {
    const {
      mode,
      open,
      handleClose = () => {},
    } = props
  
    const { control, errors, handleSubmit, onSubmit, resetValues } = useUpsertExtraTagsModal(props)
  
    return (
      <>
        <Dialog
          open={open !== (undefined || false)}
          maxWidth='lg'
          fullWidth
          onClose={() => {
            resetValues()
            handleClose()
          }}
        >
          <DialogTitle>
            {`${mode?.display ?? ''} Extra Tag`}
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
            <form noValidate>
              <Grid
                container
                spacing={5}
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 1 }}
              >
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name='title'
                      control={control}
                      rules={{ required: 'Tag Title is required' }}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          required
                          fullWidth
                          label='Title'
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors.title)}
                        />
                      )}
                    />
                    {errors.title && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.title.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
  
  
                <Grid item xs={12}>
                <FormControl fullWidth>
                    <Controller
                      name='url'
                      control={control}
                      rules={{ required: 'URL is required',
                        pattern: {
                          value: /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[a-zA-Z0-9-._~:/?#[\]@!$&'()*+,;=%]*)?$/,
                          message: 'Invalid URL format'
                        }
                       }}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          required
                          fullWidth
                          label='URL'
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors.url)}
                        />
                      )}
                    />
                    {errors.url && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.url.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              </Grid>
            </form>
          </DialogContent>
          <DialogActions>
            <Grid container spacing={5} pt={3} display={'flex'} justifyContent={'end'}>
              <Grid item xs={1.5}>
                <Button
                  fullWidth
                  type='reset'
                  onClick={() => {
                    resetValues()
                  }}
                  variant='outlined'
                >
                  Reset
                </Button>
              </Grid>
              <Grid item xs={1.5}>
                <Button fullWidth variant='contained' color='secondary' onClick={handleSubmit(onSubmit)}>
                  {mode === SAVE_MODE.CREATE ? `Create` : mode === SAVE_MODE.UPDATE ? 'Update' : ' '}
                </Button>
              </Grid>
            </Grid>
          </DialogActions>
        </Dialog>
      </>
    )
  }
  
  export default UpsertExtraTagsModal
  