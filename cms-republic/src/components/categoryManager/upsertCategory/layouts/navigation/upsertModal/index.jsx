import useUpsertNavigation from './useUpsertNavigation'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  IconButton,
  FormControl,
  FormHelperText,
  TextField,
  Card,
  CardContent,
  DialogActions,
  Button,
  Checkbox,
  FormControlLabel
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import { formField } from './constants'
import { Controller } from 'react-hook-form'
import RepublicSpinner from 'src/components/common/spinner'

const UpsertNavigation = props => {
  // ** Props
  const { open, mode, categoryTranslation, type, loading } = props

  // ** Custom hooks
  const {
    control,
    handleSubmit,
    errors,

    upsertNavigation,

    handleModalClose
  } = useUpsertNavigation(props)

  const formFieldTranslation = categoryTranslation?.upsert?.formFields

  return (
    <Dialog open={open} maxWidth='md' fullWidth>
      <DialogTitle>
        {`${categoryTranslation?.action?.[mode?.key] || ''} ${categoryTranslation?.upsert?.section?.[type?.title]}`}

        <IconButton size='small' onClick={handleModalClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Card>
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <Controller
                    name={formField.title.name}
                    control={control}
                    rules={formField.title.rules}
                    render={({ field: { value, onChange } }) => (
                      <TextField
                        value={value}
                        label={formFieldTranslation?.title}
                        onChange={onChange}
                        inputProps={{ maxLength: 30 }}
                        helperText={`${value?.length}/${30}`}
                        error={Boolean(errors[formField.title.name])}
                      />
                    )}
                  />
                  {errors[formField.title.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors[formField.title.name].message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <Controller
                    name={formField.redirectUrl.name}
                    control={control}
                    rules={formField.redirectUrl.rules}
                    render={({ field: { value, onChange } }) => (
                      <TextField
                        value={value}
                        label={formFieldTranslation?.redirectUrl}
                        onChange={onChange}
                        error={Boolean(errors[formField.redirectUrl.name])}
                      />
                    )}
                  />
                  {errors[formField.redirectUrl.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      {errors[formField.redirectUrl.name].message}
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={3}>
                <FormControl fullWidth>
                  <Controller
                    name={formField.doFollow.name}
                    control={control}
                    rules={formField.doFollow.rules}
                    render={({ field: { value, onChange } }) => (
                      <FormControlLabel
                        control={<Checkbox checked={value} onChange={onChange} />}
                        label={value ? formFieldTranslation?.doFollow : formFieldTranslation?.noFollow}
                      />
                    )}
                  />
                  {errors[formField.doFollow.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      {errors[formField.doFollow.name].message}
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={4}>
                <FormControl fullWidth>
                  <Controller
                    name={formField.openInNewTab.name}
                    control={control}
                    rules={formField.openInNewTab.rules}
                    render={({ field: { value, onChange } }) => (
                      <FormControlLabel
                        control={<Checkbox checked={value} onChange={onChange} />}
                        label={value ? formFieldTranslation?.openInNewTabYes : formFieldTranslation?.openInNewTabNo}
                      />
                    )}
                  />
                  {errors[formField.openInNewTab.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      {errors[formField.openInNewTab.name].message}
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </DialogContent>
      <DialogActions>
        <Grid container justifyContent={'end'} sx={{ mt: 5 }}>
          <Grid item xs={2}>
            <Button
              disabled={loading}
              fullWidth
              variant='contained'
              color='secondary'
              onClick={handleSubmit(upsertNavigation)}
            >
              {categoryTranslation?.action?.[mode?.key] || ''}
            </Button>
          </Grid>
        </Grid>
      </DialogActions>
      <RepublicSpinner open={loading} />
    </Dialog>
  )
}

export default UpsertNavigation
