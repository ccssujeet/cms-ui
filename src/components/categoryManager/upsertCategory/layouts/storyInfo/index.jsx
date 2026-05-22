import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Grid,
  FormControl,
  FormHelperText,
  InputLabel,
  Select,
  MenuItem,
  Switch
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { formField } from '../../Constants'
import { HEADING_STYLE, SAVE_MODE, USER_ROLE } from 'src/utils/Constants'
import RSelectField from 'src/components/common/input/RSelectField'

const StoryInfo = props => {
  const { mode, role, formFieldsTranslation, sectionTranslation, control, errors, templateList, vendorCategries } =
    props

  return (
    <Card>
      <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.storyType}</Typography>}></CardHeader>
      <CardContent>
        <Grid container spacing={5}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel error={Boolean(errors[formField.type.name])}>{formFieldsTranslation?.type}</InputLabel>
              <Controller
                name={formField.type.name}
                control={control}
                rules={formField.type.rules}
                render={({ field: { value, onChange } }) => (
                  <Select
                    multiple
                    label={formFieldsTranslation?.type}
                    value={value}
                    disabled={role !== 'ADMIN' && mode?.type === SAVE_MODE.UPDATE.type}
                    onChange={onChange}
                    error={Boolean(errors[formField.type.name])}
                  >
                    {Object.values(formField.type.value).map(type => (
                      <MenuItem key={type.value} value={type.value}>
                        {type.display}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors[formField.type.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors[formField.type.name].message}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {USER_ROLE?.[role]?.moduleConfig?.category?.template?.visibility && mode === SAVE_MODE.CREATE && (
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors[formField.template.name])}>
                  {formFieldsTranslation?.template}
                </InputLabel>

                <Controller
                  name={formField.template.name}
                  control={control}
                  watch
                  rules={formField.template.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      label={formFieldsTranslation?.template}
                      value={value}
                      disabled={role !== 'ADMIN' && mode?.type === SAVE_MODE.UPDATE.type}
                      onChange={onChange}
                      error={Boolean(errors[formField.template.name])}
                    >
                      {templateList.map(template => (
                        <MenuItem key={template._id} value={template._id}>
                          {template.name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors[formField.template.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors[formField.template.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
          <Grid item xs={12} sm={6}>
            <RSelectField
              name={formField.alternatCategoryName.name}
              label={formField.alternatCategoryName.display}
              control={control}
              rules={formField.alternatCategoryName.rules}
              error={!!errors.alternatCategoryName}
              errorMessage={errors.alternatCategoryName?.message}
              isMulti={true}
              options={vendorCategries?.map(item => ({
                value: item,
                label: item
              }))}
            />
          </Grid>
          {USER_ROLE?.[role].moduleConfig?.category?.isPinable?.visibility && (
            <Grid item xs={12} sm={6}>
              <InputLabel error={Boolean(errors[formField.isPinable.name])}>
                {formFieldsTranslation?.pinnable}
              </InputLabel>
              <FormControl fullWidth>
                <Controller
                  name={formField.isPinable.name}
                  control={control}
                  rules={formField.isPinable.rules}
                  render={({ field: { value, onChange } }) => (
                    <Switch
                      checked={value}
                      value={value}
                      disabled={mode?.type === SAVE_MODE.UPDATE.type && role !== 'ADMIN'}
                      onChange={event => {
                        onChange(event)
                      }}
                    />
                  )}
                />

                {errors[formField.isPinable.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  )
}

export default StoryInfo
