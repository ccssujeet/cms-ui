import {
  Autocomplete,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  TextField
} from '@mui/material'
import { Controller } from 'react-hook-form'
import RColorPicker from 'src/components/common/input/RColorPicker'
import RTextField from 'src/components/common/input/RTextField'
import { isNonEmptyArray } from 'src/utils'

const TemplateBlock = props => {
  const { visibility, control, errors, formFields } = props

  return (
    visibility && (
      <Grid item xs={12}>
        <Grid container spacing={5}>
          {formFields?.template?.name && formFields?.template?.visibility && (
            <Grid item xs={6} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.template.name}
                  control={control}
                  rules={formFields.template.rules}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      options={isNonEmptyArray(formFields?.template?.options) ? formFields.template.options : []}
                      getOptionLabel={(option) => option.display || ''}
                      value={formFields.template.options.find((option) => option.value === value) || null}
                      onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
                      disabled={formFields.template.disabled}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={formFields.template.display}
                          error={Boolean(errors[formFields.template.name])}
                          helperText={errors[formFields.template.name]?.message || ''}
                        />
                      )}
                    />
                  )}
                />
              </FormControl>
            </Grid>
          )}

          {formFields?.templateType?.name && formFields?.templateType?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.templateType.name}
                  control={control}
                  rules={formFields.templateType.rules}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      options={isNonEmptyArray(formFields?.templateType?.options) ? formFields.templateType.options : []}
                      getOptionLabel={(option) => option.display || ''}
                      value={formFields.templateType.options.find((option) => option.value === value) || null}
                      onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
                      disabled={formFields.templateType.disabled}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={formFields.templateType.display}
                          error={Boolean(errors[formFields.templateType.name])}
                          helperText={errors[formFields.templateType.name]?.message || ''}
                        />
                      )}
                    />
                  )}
                />
              </FormControl>
            </Grid>
          )}

          {formFields?.mTemplate?.name && formFields?.mTemplate?.visibility && (
            <Grid item xs={6} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.mTemplate.name}
                  control={control}
                  rules={formFields.mTemplate.rules}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      options={isNonEmptyArray(formFields?.mTemplate?.options) ? formFields.mTemplate.options : []}
                      getOptionLabel={(option) => option.display || ''}
                      value={formFields.mTemplate.options.find((option) => option.value === value) || null}
                      onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
                      disabled={formFields.mTemplate.disabled}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={formFields.mTemplate.display}
                          error={Boolean(errors[formFields.mTemplate.name])}
                          helperText={errors[formFields.mTemplate.name]?.message || ''}
                        />
                      )}
                    />
                  )}
                />
              </FormControl>
            </Grid>
          )}

          {formFields?.mTemplateType?.name && formFields?.mTemplateType?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.mTemplateType.name}
                  control={control}
                  rules={formFields.mTemplateType.rules}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      options={isNonEmptyArray(formFields?.mTemplateType?.options) ? formFields.mTemplateType.options : []}
                      getOptionLabel={(option) => option.display || ''}
                      value={formFields.mTemplateType.options.find((option) => option.value === value) || null}
                      onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
                      disabled={formFields.mTemplateType.disabled}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={formFields.mTemplateType.display}
                          error={Boolean(errors[formFields.mTemplateType.name])}
                          helperText={errors[formFields.mTemplateType.name]?.message || ''}
                        />
                      )}
                    />
                  )}
                />
              </FormControl>
            </Grid>
          )}

          {formFields?.dGrid?.name && formFields?.dGrid?.visibility && (
            <Grid item xs={3} sm={3}>
              <RTextField
                name={formFields.dGrid.name}
                label={formFields.dGrid.display}
                control={control}
                errors={errors}
                rules={formFields.dGrid.rules}
              />
            </Grid>
          )}

          {formFields?.dDataCol?.name && formFields?.dDataCol?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.dDataCol.name}
                  control={control}
                  rules={formFields.dDataCol.rules}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      options={isNonEmptyArray(formFields?.dDataCol?.options) ? formFields.dDataCol.options : []}
                      getOptionLabel={(option) => option.display || ''}
                      value={formFields.dDataCol.options.find((option) => option.value === value) || null}
                      onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
                      disabled={formFields.dDataCol.disabled}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={formFields.dDataCol.display}
                          error={Boolean(errors[formFields.dDataCol.name])}
                          helperText={errors[formFields.dDataCol.name]?.message || ''}
                        />
                      )}
                    />
                  )}
                />
              </FormControl>
            </Grid>
          )}


          {formFields?.mGrid?.name && formFields?.mGrid?.visibility && (
            <Grid item xs={3} sm={3}>
              <RTextField
                name={formFields.mGrid.name}
                label={formFields.mGrid.display}
                control={control}
                errors={errors}
                rules={formFields.mGrid.rules}
              />
            </Grid>
          )}

          {formFields?.mDataCol?.name && formFields?.mDataCol?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={formFields.mDataCol.name}
                  control={control}
                  rules={formFields.mDataCol.rules}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      options={isNonEmptyArray(formFields?.mDataCol?.options) ? formFields.mDataCol.options : []}
                      getOptionLabel={(option) => option.display || ''}
                      value={formFields.mDataCol.options.find((option) => option.value === value) || null}
                      onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
                      disabled={formFields.mDataCol.disabled}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={formFields.mDataCol.display}
                          error={Boolean(errors[formFields.mDataCol.name])}
                          helperText={errors[formFields.mDataCol.name]?.message || ''}
                        />
                      )}
                    />
                  )}
                />
              </FormControl>
            </Grid>
          )}


          {/* -------------------------------- Color-Field-Start -------------------------------- */}
          {formFields?.primaryColor?.name && formFields?.primaryColor?.visibility && (
            <Grid item xs={3} sm={3}>
              <RColorPicker
                name={formFields.primaryColor.name}
                label={formFields.primaryColor.display}
                control={control}
                errors={errors}
                rules={formFields.primaryColor.rules} />
            </Grid>)}

          {formFields?.secondaryColor?.name && formFields?.secondaryColor?.visibility && (
            <Grid item xs={3} sm={3}>
              <RColorPicker
                name={formFields.secondaryColor.name}
                label={formFields.secondaryColor.display}
                control={control}
                errors={errors}
                rules={formFields.secondaryColor.rules} />
            </Grid>)
          }

          {formFields?.bgColor?.name && formFields?.bgColor?.visibility && (
            <Grid item xs={3} sm={3}>
              <RColorPicker
                name={formFields.bgColor.name}
                label={formFields.bgColor.display}
                control={control}
                errors={errors}
                rules={formFields.bgColor.rules} />
            </Grid>
          )}
          {formFields?.headerColor?.name && formFields?.headerColor?.visibility && (
            <Grid item xs={3} sm={3}>
              <RColorPicker
                name={formFields.headerColor.name}
                label={formFields.headerColor.display}
                control={control}
                errors={errors}
                rules={formFields.headerColor.rules} />
            </Grid>
          )}
          {formFields?.headerBgColor?.name && formFields?.headerBgColor?.visibility && (
            <Grid item xs={3} sm={3}>
              <RColorPicker
                name={formFields.headerBgColor.name}
                label={formFields.headerBgColor.display}
                control={control}
                errors={errors}
                rules={formFields.headerBgColor.rules} />
            </Grid>
          )}


          {formFields?.cardBgColor?.name && formFields?.cardBgColor?.visibility && (
            <Grid item xs={3} sm={3}>
              <RColorPicker
                name={formFields.cardBgColor.name}
                label={formFields.cardBgColor.display}
                control={control}
                errors={errors}
                rules={formFields.cardBgColor.rules} />
            </Grid>
          )}
          {/* --------------------------------- Color-Field-End ---------------------------------- */}
          {
            formFields?.isBigBreaking?.visibility && <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <Controller
                  name={formFields?.isBigBreaking?.name}
                  control={control}
                  rules={formFields?.isBigBreaking?.rules}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      label={formFields?.isBigBreaking?.display}
                      control={
                        <Checkbox
                          checked={value}
                          onChange={(event) => {
                            onChange(event)
                          }}
                        />
                      }
                    />
                  )}
                />
                {errors?.[formFields?.isBigBreaking?.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors?.[formFields?.isBigBreaking?.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          }


        </Grid>
      </Grid>
    )
  )
}

export default TemplateBlock
