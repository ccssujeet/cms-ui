import { Checkbox, FormControl, FormControlLabel, FormHelperText, Grid, TextField } from '@mui/material'
import { Controller } from 'react-hook-form'
import SelectCategory from 'src/components/common/selectCategory'
import { formFields } from './constants'

const UpsertPrefix = props => {
  const { control, setLoading, errors, setValue, handleSubmit, upsertPrefixTransaltion } = props

  return (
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
            <Controller
              name={formFields.name.name}
              control={control}
              rules={formFields.name.rules}
              render={({ field: { value, onChange } }) => (
                <TextField
                  inputProps={{ maxLength: 30 }}
                  required
                  value={value}
                  label={upsertPrefixTransaltion?.formFields?.title}
                  onChange={onChange}
                  helperText={`${value?.length || 0}/30`}
                  error={Boolean(errors?.[formFields.name.name])}
                />
              )}
            />
            {errors?.[formFields.name.name] && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors?.[formFields.name.name]?.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl>
            <Controller
              name={formFields.published.name}
              control={control}
              rules={formFields.published.rules}
              render={({ field: { value, onChange } }) => (
                <FormControlLabel
                  label={upsertPrefixTransaltion?.formFields?.visibility(value)}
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
  )
}

export default UpsertPrefix
