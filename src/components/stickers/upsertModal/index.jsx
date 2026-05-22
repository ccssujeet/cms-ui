import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Grid,
  FormControl,
  TextField,
  FormHelperText,
  DialogActions,
  Button,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import useUpsertSticker from './useUpsertSticker'
import { Controller } from 'react-hook-form'
import { formFields } from './constants'
import SelectCategory from 'src/components/common/selectCategory'
import { MODULE } from 'src/translations/constants'
import RepublicSpinner from 'src/components/common/spinner'

const UpsertSticker = props => {
  const { mode } = props

  const {
    control,
    errors,
    setValue,
    watch,
    handleSubmit,

    loading,
    setLoading,

    performUpsertSticker,

    handleCloseModal,

    stickerAndPrefixTransaltion
  } = useUpsertSticker(props)

  const upsertStickerTransaltion = stickerAndPrefixTransaltion?.[MODULE.sticker]?.upsert

  return (
    <Dialog fullWidth maxWidth={'lg'} open={mode !== undefined}>
      <DialogTitle>
        {upsertStickerTransaltion?.[mode?.key]?.title}
        <IconButton size='small' onClick={handleCloseModal} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form noValidate>
          <Grid container sx={{ pt: 2 }} spacing={5}>
            <Grid item xs={12}>
              <SelectCategory
                multiple
                disableCloseOnSelect
                categoryFieldConfig={formFields.categories.config}
                handleSubmit={handleSubmit}
                control={control}
                errors={errors}
                setValue={setValue}
                setLoading={setLoading}
                gridStyle={{
                  l1: {
                    xs: 12
                  }
                }}
              />
            </Grid>

            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors?.[formFields.style.name])}>
                  {upsertStickerTransaltion?.formFields?.style}
                </InputLabel>
                <Controller
                  name={formFields.style.name}
                  control={control}
                  rules={formFields.style.rules}
                  render={({ field: { value, onChange } }) => {
                    return (
                      <Select
                        value={value}
                        label={upsertStickerTransaltion?.formFields?.style}
                        onChange={onChange}
                        error={Boolean(errors?.[formFields.style.name])}
                      >
                        {Object.values(formFields.style.options).map(eachStyle => (
                          <MenuItem key={eachStyle.value} value={eachStyle.value}>
                            <Typography style={eachStyle.style}>
                              {watch(formFields.name.name)?.toUpperCase() || eachStyle.display.toUpperCase()}
                            </Typography>
                          </MenuItem>
                        ))}
                      </Select>
                    )
                  }}
                />
                {errors?.[formFields.style.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors?.[formFields.style.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={6}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.name.name}
                  control={control}
                  rules={formFields.name.rules}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      inputProps={{ maxLength: 30 }}
                      required
                      value={value}
                      label={upsertStickerTransaltion?.formFields?.title}
                      onChange={onChange}
                      helperText={`${value?.length || 0}/30`}
                      error={Boolean(errors?.[formFields.name.name])}
                    />
                  )}
                />
                {errors?.[formFields.name.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors?.[formFields.name.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={6}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '50px',
                height: '80px'
              }}
            >
              <Typography style={formFields?.style?.options[watch(formFields.style.name)]?.style}>
                {watch(formFields.name.name)?.toUpperCase()}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <FormControl>
                <Controller
                  name={formFields.published.name}
                  control={control}
                  rules={formFields.published.rules}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      label={upsertStickerTransaltion?.formFields?.visibility(value)}
                      sx={errors?.[formFields.published.name] ? { color: 'error.main' } : null}
                      control={
                        <Checkbox
                          checked={value}
                          defaultChecked={formFields.published.defaultValue}
                          onChange={onChange}
                          sx={errors?.[formFields.published.name] ? { color: 'error.main' } : null}
                        />
                      }
                    />
                  )}
                />
                {errors?.[formFields.published.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors?.[formFields.published.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          </Grid>
        </form>
      </DialogContent>
      <DialogActions>
        <Button variant='contained' color='secondary' onClick={handleSubmit(performUpsertSticker)}>
          {stickerAndPrefixTransaltion?.action?.[mode?.key]}
        </Button>
      </DialogActions>

      <RepublicSpinner open={loading} />
    </Dialog>
  )
}

export default UpsertSticker
