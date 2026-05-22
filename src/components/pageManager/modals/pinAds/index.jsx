import {
  Box,
  Button,
  Card,
  CardContent,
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
  LinearProgress,
  Stack,
  TextField
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import useAdsWidgetUpdate from './useAdsWidgetModal'
import CommonFields from '../commonFields'
import { Controller } from 'react-hook-form'
import { WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM } from 'src/utils/Constants'

const PinAdsWidgetModel = props => {
  const { open, mode, handleClose, adsDetails, pageDetails, getPageDetails } = props
  const { formFields, control, watch, handleSubmit, errors, onSubmit, translation } = useAdsWidgetUpdate(props)

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${translation?.upsert?.[mode?.key]?.title} ${_.startCase(translation?.title)}`}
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
                  <CommonFields control={control} errors={errors} formFields={formFields} visibility={adsDetails} />
                </Grid>

                <Grid item xs={12}>

                  <Grid container spacing={5} >
                    <Grid item xs={12}>
                      <Divider sx={{ py: 5 }}>
                        <Chip label='Web Ads' />
                      </Divider>
                    </Grid>
                    {Object.values(formFields?.webAds)?.map((eachField, key) => {
                      return (
                        <Grid item xs={6} key={key}>
                          <FormControl fullWidth>
                            <Controller
                              name={`${eachField?.name}`}
                              control={control}
                              rules={eachField?.rules}
                              render={({ field: { value, onChange } }) => (
                                <TextField
                                  value={value}
                                  disabled={eachField?.disabled}
                                  label={eachField?.display}
                                  onChange={event => {
                                    onChange(event)
                                  }}
                                  error={Boolean(errors[`${eachField?.name}`])}
                                />
                              )}
                            />
                            {errors[`${eachField?.name}`] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[`${eachField?.name}`]?.message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )
                    })}
                  </Grid>

                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <Divider sx={{ py: 5 }}>
                        <Chip label='Mobile Ads' />
                      </Divider>
                    </Grid>
                    {Object.values(formFields?.mAds)?.map((eachField, key) => {
                      return (
                        <Grid item xs={6} key={key}>

                          <FormControl fullWidth>
                            <Controller
                              name={`${eachField?.name}`}
                              control={control}
                              rules={eachField?.rules}
                              render={({ field: { value, onChange } }) => (
                                <TextField
                                  value={value}
                                  disabled={eachField?.disabled}
                                  label={eachField?.display}
                                  onChange={event => {
                                    onChange(event)
                                  }}
                                  error={Boolean(errors[`${eachField?.name}`])}
                                />
                              )}
                            />
                            {errors[`${eachField?.name}`] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[`${eachField?.name}`]?.message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )
                    })}
                  </Grid>

                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <Divider sx={{ py: 5 }}>
                        <Chip label='Apps Ads' />
                      </Divider>
                    </Grid>
                    {Object.values(formFields?.appAds)?.map((eachField, key) => {
                      return (
                        <Grid item xs={6} key={key}>

                          <FormControl fullWidth>
                            <Controller
                              name={`${eachField?.name}`}
                              control={control}
                              rules={eachField?.rules}
                              render={({ field: { value, onChange } }) => (
                                <TextField
                                  value={value}
                                  disabled={eachField?.disabled}
                                  label={eachField?.display}
                                  onChange={event => {
                                    onChange(event)
                                  }}
                                  error={Boolean(errors[`${eachField?.name}`])}
                                />
                              )}
                            />
                            {errors[`${eachField?.name}`] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[`${eachField?.name}`]?.message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )
                    })}
                  </Grid>



                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <Divider sx={{ py: 5 }}>
                        <Chip label='AMP Ads' />
                      </Divider>
                    </Grid>
                    {Object.values(formFields?.ampAds)?.map((eachField, key) => {
                      return (
                        <Grid item xs={6} key={key}>

                          <FormControl fullWidth>
                            <Controller
                              name={`${eachField?.name}`}
                              control={control}
                              rules={eachField?.rules}
                              render={({ field: { value, onChange } }) => (
                                <TextField
                                  value={value}
                                  disabled={eachField?.disabled}
                                  label={eachField?.display}
                                  onChange={event => {
                                    onChange(event)
                                  }}
                                  error={Boolean(errors[`${eachField?.name}`])}
                                />
                              )}
                            />
                            {errors[`${eachField?.name}`] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[`${eachField?.name}`]?.message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )
                    })}
                  </Grid>



                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <Divider sx={{ py: 5 }}>
                        <Chip label='Video Ads' />
                      </Divider>
                    </Grid>

                    {formFields?.vdoId?.name && formFields?.vdoId?.visibility && (
                      <Grid item xs={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={formFields?.vdoId?.name}
                            control={control}
                            rules={formFields?.vdoId?.rules}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                value={value}
                                disabled={formFields?.vdoId?.disabled}
                                label={formFields?.vdoId?.display}
                                onChange={onChange}
                                error={Boolean(errors[formFields?.vdoId?.name])}
                              />
                            )}
                          />
                          {errors[formFields?.vdoId?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors[formFields?.vdoId?.name]?.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}


                  </Grid>




                </Grid>
              </form>
            </CardContent>
          </Card>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
            {translation?.action?.[mode?.key]}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default PinAdsWidgetModel
