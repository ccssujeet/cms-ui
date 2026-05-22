// ** MUI Imports
import Grid from '@mui/material/Grid'
import Select from '@mui/material/Select'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'

import { Controller } from 'react-hook-form'

import { Card, CardContent, Dialog, DialogContent, DialogTitle, DialogActions, IconButton, Switch } from '@mui/material'
import Icon from '../../../@core/components/icon'

import { MediaModal, MediaModalModeType } from '../../writingStory/media/mediaModal'

import { generateSlug, getFullImageUrl } from '../../../utils'
import { useUpsertTagManager } from './useUpsertTagManager'
import { SAVE_MODE } from 'src/utils/Constants'
import RepublicTagsInput from 'src/components/common/republicTagsInput'

const UpsertTagDialog = props => {
  const { openDialog } = props

  const {
    mediaModalType,
    setMediaModalType,

    pickedMedia,
    setPickedMedia,
    handleClose,
    handleMediaUpload,
    handleMediaModalClose,
    setValue,
    control,
    handleSubmit,
    errors,
    onSubmit,

    disableButton,

    tagPersonalityTranslation
  } = useUpsertTagManager(props)

  const actionTranslation = tagPersonalityTranslation?.action
  const upsertTranslation = tagPersonalityTranslation?.upsert
  const formFieldsTranslation = upsertTranslation?.formFields

  return (
    <Dialog open={openDialog !== undefined} maxWidth='lg' fullWidth onClose={handleClose}>
      <DialogTitle>
        {upsertTranslation?.[openDialog?.key]?.title}
        <IconButton size='small' onClick={handleClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Card>
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Controller
                      name='name'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          value={value}
                          label={formFieldsTranslation?.name}
                          onChange={event => {
                            if (!(openDialog?.type === SAVE_MODE?.UPDATE?.type)) {
                              setValue('slug', generateSlug(event?.target?.value))
                            }
                            onChange(event)
                          }}
                          placeholder='Name'
                          error={Boolean(errors.name)}
                        />
                      )}
                    />
                    {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel error={Boolean(errors.type)}>{formFieldsTranslation?.type}</InputLabel>
                    <Controller
                      name='type'
                      control={control}
                      rules={{ required: 'Please select type' }}
                      render={({ field: { value, onChange } }) => (
                        <Select
                          disabled={openDialog?.type === SAVE_MODE?.UPDATE?.type}
                          value={value}
                          label={formFieldsTranslation?.type}
                          onChange={onChange}
                          error={Boolean(errors.type)}
                        >
                          <MenuItem value='Tag'>Tag</MenuItem>
                          <MenuItem value='Personality'>Personality</MenuItem>
                        </Select>
                      )}
                    />
                    {errors.type && <FormHelperText sx={{ color: 'error.main' }}>{errors.type.message}</FormHelperText>}
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Controller
                      name='slug'
                      control={control}
                      rules={{
                        required: 'Please enter slug',
                        pattern: {
                          value: /^[^/]*$/,
                          message: `'/' not allowed`
                        }
                      }}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          disabled={openDialog?.type === SAVE_MODE?.UPDATE?.type}
                          value={value}
                          label={formFieldsTranslation?.slug}
                          onChange={event => {
                            onChange(event)
                            setValue('slug', event?.currentTarget?.value?.replace(/\s+\ /g, ' ').toLowerCase())
                          }}
                          placeholder='Slug'
                          error={Boolean(errors.slug)}
                        />
                      )}
                    />
                    {errors.slug && <FormHelperText sx={{ color: 'error.main' }}>{errors.slug.message}</FormHelperText>}
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name='alternative_word'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <RepublicTagsInput
                          name='alternative_word'
                          value={value}
                          onChange={onChange}
                          placeHolder={formFieldsTranslation?.keywords?.alt}
                          error={Boolean(errors.alternative_word)}
                        />
                      )}
                    />
                    {errors.alternative_word && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.alternative_word.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name='not_including'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <RepublicTagsInput
                          name='not_including'
                          value={value}
                          onChange={onChange}
                          placeHolder={formFieldsTranslation?.keywords?.notIncluding}
                          error={Boolean(errors.not_including)}
                        />
                      )}
                    />
                    {errors.not_including && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.not_including.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={12}>
                  <FormControl fullWidth>
                    <Controller
                      name='meta_keyword'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => {
                        return (
                          <RepublicTagsInput
                            name='meta_keyword'
                            value={value}
                            onChange={onChange}
                            placeHolder={formFieldsTranslation?.keywords?.meta}
                            error={Boolean(errors.meta_keyword)}
                          />
                        )
                      }}
                    />
                    {errors.meta_keyword && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors?.meta_keyword?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Controller
                      name='meta_title'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          value={value}
                          label={formFieldsTranslation?.metaTitle}
                          onChange={onChange}
                          error={Boolean(errors.meta_title)}
                        />
                      )}
                    />
                    {errors.meta_title && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors?.meta_title?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={12}>
                  <FormControl fullWidth>
                    <Controller
                      name='meta_description'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          rows={3}
                          multiline
                          value={value}
                          label={formFieldsTranslation?.metaDescription}
                          onChange={onChange}
                          error={Boolean(errors.meta_description)}
                        />
                      )}
                    />
                    {errors.meta_description && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.meta_description.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name='description'
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          value={value}
                          multiline
                          rows={3}
                          label={formFieldsTranslation?.description}
                          onChange={onChange}
                          error={Boolean(errors.description)}
                        />
                      )}
                    />
                    {errors.description && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl>
                    <Button
                      name={'image'}
                      rules={{ required: true }}
                      component='label'
                      color='primary'
                      variant='outlined'
                      onClick={() => {
                        setMediaModalType(MediaModalModeType.IMAGE)
                      }}
                    >
                      {actionTranslation?.uploadTagPersonalityImage}
                    </Button>
                    {errors.image && <FormHelperText sx={{ color: 'error.main' }}>Please upload image</FormHelperText>}
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <InputLabel error={Boolean(errors.isActive)}>{formFieldsTranslation?.status}</InputLabel>
                  <FormControl>
                    <Controller
                      name='isActive'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <Switch
                          checked={value}
                          onChange={event => {
                            onChange(event)
                          }}
                        />
                      )}
                    />
                    {errors.isActive && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                {pickedMedia?.image?.filePath && (
                  <Grid item xs={4}>
                    <img
                      src={pickedMedia.image ? getFullImageUrl(pickedMedia?.image?.filePath) : '/images/avatars/1.png'}
                      alt='Tag/personality Preview'
                      style={{ width: '100%', height: 'auto' }}
                    />
                  </Grid>
                )}
              </Grid>
            </form>
          </CardContent>
        </Card>

        <MediaModal
          mode={mediaModalType}
          handleClose={handleMediaModalClose}
          handleUpload={handleMediaUpload}
          pickedMedia={pickedMedia}
          setPickedMedia={setPickedMedia}
        />
      </DialogContent>
      <DialogActions>
        <Grid container justifyContent={'end'}>
          <Grid item xs={2}>
            <Button
              fullWidth
              disabled={disableButton}
              variant='contained'
              style={{ marginTop: 10 }}
              onClick={handleSubmit(onSubmit)}
            >
              {actionTranslation?.[openDialog?.key]}
            </Button>
          </Grid>
        </Grid>
      </DialogActions>
    </Dialog>
  )
}

export default UpsertTagDialog
