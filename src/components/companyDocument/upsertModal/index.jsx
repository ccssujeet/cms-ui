import {
  Button,
  CardContent,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  Stack,
  TextField,
} from '@mui/material'
import { Controller } from 'react-hook-form'
import Icon from 'src/@core/components/icon'
import useDocumentUpsertModal from './useDocumentUpsertModal'
import { documentformFields } from './Constants'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'
import { SAVE_MODE } from 'src/utils/Constants'


const DocumentUpsertModal = props => {
  const { mode } = props


  const {
    control,
    errors,
    handleSubmit,
    onSubmit,
    setValue,
    closeUpsertModalHandler,
    documentTranslation
  } = useDocumentUpsertModal(props)

  const formFieldsTranslation = documentTranslation?.formFields
  const actionsTranslation = documentTranslation?.action
  const upsertTranslation = documentTranslation?.upsert


  return (
    <>
      <Dialog open={mode !== undefined} maxWidth='lg' fullWidth onClose={closeUpsertModalHandler}>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {upsertTranslation?.[mode?.key]?.title}
          </Stack>
          <IconButton
            size='small'
            onClick={closeUpsertModalHandler}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <CardContent>
            <form noValidate>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={documentformFields.title.name}
                      control={control}
                      rules={documentformFields.title.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          label={formFieldsTranslation?.title}
                          value={value}
                          onChange={(event) => {

                            onChange(event)
                          }}
                          error={Boolean(errors[documentformFields.title.name])}
                        />
                      )}
                    />
                    {errors[documentformFields.title.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[documentformFields.title.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={documentformFields.description.name}
                      control={control}
                      rules={documentformFields.description.rules}
                      render={({ field: { value, onChange } }) => (
                        <RepublicEditor
                          placeholder={formFieldsTranslation?.description}
                          height={'200px'}
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors[documentformFields.description.name])}
                        />
                      )}
                    />
                    {errors[documentformFields.description.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[documentformFields.description.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                
                {mode === SAVE_MODE.UPDATE && (
                
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={documentformFields.hidden.name}
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={value}
                              onChange={(e) => onChange(e.target.checked)}
                            />
                          }
                          label={formFieldsTranslation?.hidden || 'Hide Document'}
                        />
                      )}
                    />
                  </FormControl>
                </Grid>
                
                )}


                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={documentformFields.file.name}
                      control={control}
                      rules={documentformFields.file.rules}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Button variant='outlined' component='label'>
                            {formFieldsTranslation?.uploadPdf || 'Upload PDF'}
                            <input
                              type='file'
                              accept='application/pdf'
                              hidden
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                onChange(file)
                              }}
                            />
                          </Button>
                          {value?.name && (
                            <FormHelperText sx={{ mt: 1 }}>
                              Selected file: <strong>{value.name}</strong>
                            </FormHelperText>
                          )}
                        </>
                      )}
                    />

                    {errors[documentformFields.file.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[documentformFields.file.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

              </Grid>
            </form>
          </CardContent>
        </DialogContent>
        <DialogActions>
          <Grid container justifyContent={'end'} mt={5}>
            <Grid item xs={2}>
              <Button fullWidth variant='contained' onClick={handleSubmit(onSubmit)}>
                {actionsTranslation?.[mode?.key]}
              </Button>
            </Grid>
          </Grid>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default DocumentUpsertModal
