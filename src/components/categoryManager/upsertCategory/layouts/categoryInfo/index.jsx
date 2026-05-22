import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Grid,
  FormControl,
  FormHelperText,
  TextField
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { formField } from '../../Constants'
import { HEADING_STYLE, SAVE_MODE } from 'src/utils/Constants'
import SelectCategory from 'src/components/common/selectCategory'
import { generateSlug, getFullImageUrl } from 'src/utils'

const CategoryInfo = props => {
  const {
    mode,

    formFieldsTranslation,
    sectionTranslation,

    control,
    errors,
    watch,
    getValues,
    reset,
    setValue,

    upsertCategoryType,

    theme,
    color,
    setColor,
    fontColor,
    setFontColor,

    setCategories,
    setLoading,
  } = props

  return (
    <Card>
      <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.categoryInfo}</Typography>} />
      <CardContent>
        <Grid container spacing={5}>
          <Grid item xs={12}>
            {formField?.category[upsertCategoryType?.level]?.visibility && (
              <Grid item xs={12}>
                <SelectCategory
                  setLoading={setLoading}
                  setSelectedCategories={setCategories}
                  watch={watch}
                  control={control}
                  errors={errors}
                  reset={reset}
                  categoryFieldConfig={formField?.category[upsertCategoryType.level]?.config(mode)}
                />
              </Grid>
            )}
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formField.name.name}
                control={control}
                rules={formField.name.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    disabled={mode?.type === SAVE_MODE?.UPDATE?.type}
                    value={value}
                    label={formFieldsTranslation?.categoryTitle}
                    onChange={(event) => {
                      if (mode?.type === SAVE_MODE?.CREATE?.type) {
                        setValue(formField.slug.name, generateSlug(event.target.value))
                      }
                      onChange(event)
                    }}
                    inputProps={{ maxLength: 25 }}
                    helperText={`${value?.length}/${25}`}
                    error={Boolean(errors[formField.name.name])}
                  />
                )}
              />
              {errors[formField.name.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors[formField.name.name].message}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formField.slug.name}
                control={control}
                rules={formField.slug.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    disabled={mode?.type === SAVE_MODE?.UPDATE?.type}
                    value={value}
                    label={formFieldsTranslation?.categorySlug}
                    onChange={onChange}
                    error={Boolean(errors.name)}
                  />
                )}
              />
              {errors[formField.slug.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors[formField.slug.name].message}</FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formField.frontend_name.name}
                control={control}
                rules={formField.frontend_name.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={value}
                    label={formFieldsTranslation?.frontendTitle}
                    onChange={e => {
                      onChange(e)
                    }}
                    onBlur={e => {
                      if (e.target.value && !getValues(formField.menu_title.name)) {
                        setValue(formField.menu_title.name, e.target.value)
                      }
                    }}
                    inputProps={{ maxLength: 25 }}
                    helperText={`${value?.length}/${25}`}
                    error={Boolean(errors[formField.frontend_name.name])}
                  />
                )}
              />
              {errors[formField.frontend_name.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formField.frontend_name.name]?.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={2}>
            <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
              <Controller
                name={formField.color_code.name}
                control={control}
                rules={formField.color_code.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    label={formFieldsTranslation?.backgroungColorCode}
                    type='color'
                    value={value}
                    onChange={e => {
                      onChange(e.target.value)
                      setColor(e.target.value)
                    }}
                    InputProps={{
                      style: {
                        color: theme.palette.getContrastText(color)
                      }
                    }}
                  />
                )}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={2}>
            <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
              <Controller
                name={formField.font_color.name}
                control={control}
                rules={formField.font_color.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    label={formFieldsTranslation?.fontColorCode}
                    type='color'
                    value={value}
                    onChange={e => {
                      onChange(e.target.value)
                      setFontColor(e.target.value)
                    }}
                    InputProps={{
                      style: {
                        color: theme.palette.getContrastText(fontColor)
                      }
                    }}
                  />
                )}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
              <Controller
                name={formField.description.name}
                control={control}
                rules={formField.description.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    onChange={onChange}
                    value={value}
                    id='outlined-textarea'
                    label={formFieldsTranslation?.description}
                    multiline
                    error={Boolean(errors[formField.description.name])}
                  />
                )}
              />
              {errors[formField.description.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formField.description.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default CategoryInfo
