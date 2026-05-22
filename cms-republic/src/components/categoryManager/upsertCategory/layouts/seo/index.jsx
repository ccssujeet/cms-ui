import { Card, CardHeader, CardContent, Typography, Grid, FormControl, FormHelperText, TextField } from '@mui/material'
import { Controller } from 'react-hook-form'
import { formField } from '../../Constants'
import { HEADING_STYLE } from 'src/utils/Constants'
import RepublicTagsInput from 'src/components/common/republicTagsInput'

const SeoInfo = props => {
  const { formFieldsTranslation, sectionTranslation, control, errors, watch } = props

  const enteredKeywordCount = watch !== undefined ? watch(formField.meta_keywords.name)?.length : 0
  const maxKeywordAllowed = formField?.meta_keywords?.rules?.maxKeyword?.value ?? 0

  return (
    <Card>
      <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.seo}</Typography>}></CardHeader>
      <CardContent>
        <Grid container spacing={5}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formField.meta_title.name}
                control={control}
                rules={formField.meta_title.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={value}
                    label={formFieldsTranslation?.metaTitle}
                    onChange={onChange}
                    error={Boolean(errors[formField.meta_title.name])}
                  />
                )}
              />
              {errors[formField.meta_title.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formField.meta_title.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <Controller
                name={formField.meta_keywords.name}
                control={control}
                rules={formField.meta_keywords.rules}
                render={({ field: { value, onChange } }) => (
                  <RepublicTagsInput
                    name={formField.meta_keywords.name}
                    value={value}
                    onChange={onChange}
                    error={Boolean(errors[formField.meta_keywords.name])}
                  />
                )}
              />
              {
                watch && <FormHelperText sx={enteredKeywordCount > maxKeywordAllowed ? { color: 'error.main' } : {}}>
                  {`${enteredKeywordCount}/${maxKeywordAllowed}`}
                </FormHelperText>
              }

              {errors[formField.meta_keywords.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formField.meta_keywords.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <Controller
                name={formField.meta_description.name}
                control={control}
                rules={formField.meta_description.rules}
                render={({ field }) => (
                  <TextField
                    rows={2}
                    multiline
                    {...field}
                    label={formFieldsTranslation?.metaDescription}
                    error={Boolean(errors[formField.meta_description.name])}
                  />
                )}
              />
              {errors[formField.meta_description.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formField.meta_description.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default SeoInfo
