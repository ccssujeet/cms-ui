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
import usePinEmbedWidgetModal from './usePinEmbedWidgetModal'
import { Controller } from 'react-hook-form'
import CommonFields from '../commonFields'
import CancelIcon from '@mui/icons-material/Cancel'

const PinEmbedWidgetModal = props => {
  const { open, mode, pinEmbedDetails } = props

  const {
    formFields,
    ref,

    control,
    handleSubmit,
    onSubmit,
    errors,

    addPinEmbedHandler,
    removePinEmbedHandler,
    updatePinEmbedFormFields,

    resetFormFieldsCloseModal,

    pinEmbedTranslation
  } = usePinEmbedWidgetModal(props)

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${pinEmbedTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(pinEmbedDetails?.title)}`}
          </Stack>
          <IconButton
            size='small'
            onClick={resetFormFieldsCloseModal}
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
                    visibility={pinEmbedDetails}
                  />

                  <Grid item xs={12}>
                    <Divider sx={{ py: 5 }}>
                      <Chip label={pinEmbedTranslation?.section?.embedCode} />
                    </Divider>
                  </Grid>

                  <Grid item xs={12} display={'flex'} direction={'row'} justifyContent={'end'}>
                    <Button
                      variant='contained'
                      color='info'
                      onClick={() => {
                        if (addPinEmbedHandler) {
                          addPinEmbedHandler()
                        }
                      }}
                    >
                      {pinEmbedTranslation?.action?.addMore}
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Grid container sx={{ flexWrap: 'nowrap', overflow: 'auto' }}>
                      {formFields?.pinEmbedInfo?.map((eachItem, index) => {
                        const quoteEmbed = index + 1

                        return (
                          <Grid key={index} item xs={4} sx={{ minWidth: '45%', width: '45%' }}>
                            <Card sx={{ padding: 5 }}>
                              <CardHeader
                                title={`${pinEmbedTranslation?.section?.embedCode} ${quoteEmbed}`}
                                action={
                                  quoteEmbed > 1 ? (
                                    <IconButton aria-label='settings'>
                                      <CancelIcon
                                        onClick={() => {
                                          if (removePinEmbedHandler) {
                                            removePinEmbedHandler(eachItem)
                                          }
                                        }}
                                      />
                                    </IconButton>
                                  ) : null
                                }
                              />

                              <Grid container spacing={5}>
                                {eachItem.fields
                                  ?.filter?.(eachField => eachField?.visibility)
                                  ?.map((eachField, fieldIndex) => {
                                    return (
                                      <Grid key={`${eachField.name}`} item xs={12}>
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
                                                  updatePinEmbedFormFields(event.target.value, index, fieldIndex)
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

        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
            {pinEmbedTranslation?.action?.[mode?.key]}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default PinEmbedWidgetModal
