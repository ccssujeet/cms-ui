import {
  Button,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
  DialogActions,
  Stack
} from '@mui/material'
import Icon from '../../../@core/components/icon'
import SelectCategory from '../../common/selectCategory'
import { Controller } from 'react-hook-form'
import React from 'react'
import { useUpsertTrendingBar } from './useUpsertTrendingBar'
import { formfields } from './Constants'
import { TRENDING_BAR_SOURCE } from 'src/utils/Constants'

const UpsertTrendingBar = props => {
  const { mode, sourcePage } = props

  const {
    loading,

    control,
    watch,
    handleSubmit,
    errors,
    reset,

    setCategories,
    trendingBarModalCloseHandler,

    handleTrendingBarForm,

    resetForm,

    commonEntitiesTranslation
  } = useUpsertTrendingBar(props)

  const trendingBarTranslation = commonEntitiesTranslation?.trendingBar
  const formFieldsTranslation = commonEntitiesTranslation?.trendingBar?.formField

  return (
    <Dialog open={sourcePage !== undefined} maxWidth='lg' fullWidth>
      <DialogTitle>
        <>
          <Stack gap={2} flexDirection={'row'} alignItems={'center'}>
            {`${commonEntitiesTranslation?.action[mode?.key]} ${trendingBarTranslation?.title}`}
            <>
              <FormControl>
                <Controller
                  name={formfields.status.name}
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <Switch
                      checked={value}
                      onChange={event => {
                        onChange(event)
                      }}
                    />
                  )}
                />
                {errors[formfields.status.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors[formfields.status.name].message}</FormHelperText>
                )}
              </FormControl>
              <InputLabel error={Boolean(errors[formfields.status.name])}>{formFieldsTranslation?.status}</InputLabel>
              {!watch(formfields.status.name) && (
                <FormHelperText sx={{ color: 'error.main' }}>Note: ( {formFieldsTranslation?.note} )</FormHelperText>
              )}
            </>
          </Stack>
        </>
        <IconButton
          size='small'
          onClick={trendingBarModalCloseHandler}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <CardContent>
          <form noValidate>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel error={Boolean(errors[formfields.type.name])}>
                    {formFieldsTranslation?.selectType}
                  </InputLabel>
                  <Controller
                    name={formfields.type.name}
                    control={control}
                    rules={formfields.type.rules}
                    render={({ field: { value, onChange } }) => (
                      <Select
                        label={formFieldsTranslation?.selectType}
                        value={value}
                        onChange={onChange}
                        disabled={sourcePage?.disabled}
                        error={Boolean(errors[formfields.type.name])}
                      >
                        {Object.values(TRENDING_BAR_SOURCE).map(page => (
                          <MenuItem key={page.value} value={page.value}>
                            {page.display}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors[formfields.type.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {formfields?.categories?.visibility && (
                <Grid item xs={12}>
                  <SelectCategory
                    setSelectedCategories={setCategories}
                    watch={watch}
                    control={control}
                    errors={errors}
                    reset={reset}
                    handleSubmit={handleSubmit}
                    categoryFieldConfig={formfields?.categories?.config}
                  />
                </Grid>
              )}
              {sourcePage?.fields?.keyword?.visibility && (
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={formfields.keyword.name}
                      control={control}
                      rules={formfields.keyword.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          value={value}
                          label={formFieldsTranslation?.name}
                          onChange={onChange}
                          inputProps={{ maxLength: 50 }}
                          helperText={`${value?.length}/50`}
                          error={Boolean(errors[formfields.keyword.name])}
                        />
                      )}
                    />
                    {errors[formfields.keyword.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formfields.keyword.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {sourcePage?.fields?.headline?.visibility && (
                <Grid item xs={12} sm={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={formfields.headline.name}
                      control={control}
                      rules={formfields.headline.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          value={value}
                          multiline
                          rows={2}
                          label={formFieldsTranslation?.headline}
                          onChange={onChange}
                          inputProps={{ maxLength: 150 }}
                          helperText={`${value?.length}/150`}
                          error={Boolean(errors[formfields.headline.name])}
                        />
                      )}
                    />
                    {errors[formfields.headline.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors?.[formfields.headline.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <Controller
                    name={formfields.url.name}
                    control={control}
                    rules={formfields.url.rules}
                    render={({ field: { value, onChange } }) => (
                      <TextField
                        value={value}
                        label={formFieldsTranslation?.url}
                        onChange={onChange}
                        error={Boolean(errors[formfields.url.name])}
                      />
                    )}
                  />
                  {errors[formfields.url.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors[formfields.url.name].message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </DialogContent>
      <DialogActions>
        <Grid container spacing={5} justifyContent={'right'}>
          <Grid item xs={2}>
            <Button
              disabled={loading}
              fullWidth
              type='reset'
              variant='outlined'
              color='secondary'
              onClick={() => resetForm()}
            >
              {commonEntitiesTranslation?.action?.reset}
            </Button>
          </Grid>
          <Grid item xs={2}>
            <Button
              fullWidth
              disabled={loading}
              color={'secondary'}
              variant='contained'
              onClick={handleSubmit(handleTrendingBarForm)}
            >
              {commonEntitiesTranslation?.action[mode?.key]}
            </Button>
          </Grid>
        </Grid>
      </DialogActions>
    </Dialog>
  )
}

export default UpsertTrendingBar
