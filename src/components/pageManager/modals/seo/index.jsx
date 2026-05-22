import {
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  Stack,
  TextField
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import useSeo from './useSeo'
import { Controller } from 'react-hook-form'
import { getOptionalOrMandatoryLabel } from 'src/utils'
import RepublicTagsInput from 'src/components/common/republicTagsInput'

const Seo = props => {
  // ** Props
  const { open, mode, handleClose, seoDetails } = props

  // ** Custom hooks
  const { commonEntitiesTranslation, loading, formFields, control, handleSubmit, errors, onSubmit } = useSeo(props)

  const seoTranslation = commonEntitiesTranslation?.seo

  return (
    <Dialog open={open} maxWidth='lg' fullWidth>
      <DialogTitle>
        <Stack direction={'row'} gap={5}>
          {`${commonEntitiesTranslation?.action?.[mode?.key] ?? ''} ${seoTranslation?.title ?? ''}`}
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
                {formFields?.metaTitle?.visibility && (
                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <Controller
                        name={formFields?.metaTitle?.name}
                        control={control}
                        rules={formFields?.metaTitle?.rules}
                        render={({ field: { value, onChange } }) => (
                          <TextField
                            label={getOptionalOrMandatoryLabel(
                              seoTranslation?.formField?.metaTitle,
                              !formFields?.metaTitle?.rules?.required
                            )}
                            value={value}
                            onChange={onChange}
                            error={Boolean(errors[formFields?.metaTitle?.name])}
                          />
                        )}
                      />
                      {errors[formFields?.metaTitle?.name] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors[formFields?.metaTitle?.name]?.message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}

                {formFields.metaKeywords.visibility && (
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <Controller
                        name={formFields?.metaKeywords.name}
                        control={control}
                        rules={formFields?.metaKeywords?.rules}
                        render={({ field: { value, onChange } }) => (
                          <RepublicTagsInput
                            name={formFields?.metaKeywords.name}
                            value={value}
                            onChange={onChange}
                            error={Boolean(errors?.[formFields?.metaKeywords.name])}
                          />
                        )}
                      />
                      {errors[formFields?.metaKeywords?.name] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors[formFields?.metaKeywords?.name]?.message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}
                {formFields.metaDescription.visibility && (
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <Controller
                        name={formFields?.metaDescription?.name}
                        control={control}
                        rules={formFields?.metaDescription?.rules}
                        render={({ field: { value, onChange } }) => (
                          <TextField
                            label={getOptionalOrMandatoryLabel(
                              seoTranslation?.formField?.metaDiscription,
                              !formFields?.metaDescription?.rules?.required
                            )}
                            value={value}
                            onChange={onChange}
                            multiline
                            rows={5}
                            error={Boolean(errors[formFields?.metaDescription?.name])}
                          />
                        )}
                      />
                      {errors[formFields?.metaDescription?.name] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors[formFields?.metaDescription?.name]?.message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}
              </Grid>
            </form>
          </CardContent>
        </Card>
      </DialogContent>

      <DialogActions>
        <Button
          disabled={loading}
          color={'secondary'}
          onClick={handleSubmit(onSubmit)}
          type='submit'
          variant='contained'
          sx={{ mt: 5 }}
        >
          {loading ? (
            <>
              {commonEntitiesTranslation?.action?.saving}... <CircularProgress color='warning' size={20} />
            </>
          ) : (
            commonEntitiesTranslation?.action?.[mode?.key]
          )}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default Seo
