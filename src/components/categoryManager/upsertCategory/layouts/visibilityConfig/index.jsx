import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Grid,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  FormHelperText,
  Radio
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { formField } from '../../Constants'
import { HEADING_STYLE } from 'src/utils/Constants'

export const VisibilityConfig = props => {
  const { formFieldsTranslation, sectionTranslation, control, errors } = props

  return (
    <Card>
      <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.visibilityConfig}</Typography>} />
      <CardContent>
        <Grid container xs={12}>
          {formField.publish.visibility && (
            <Grid item xs={12} sm={3}>
              <FormControl error={Boolean(errors.radio)}>
                <FormLabel>{formFieldsTranslation?.publish?.title}</FormLabel>
                <Controller
                  name={formField.publish.name}
                  control={control}
                  rules={formField.publish.rules}
                  render={({ field }) => (
                    <RadioGroup
                      row
                      {...field}
                      aria-label={formField.publish.name}
                      name='validation-basic-radio'
                      defaultValue='1'
                    >
                      <FormControlLabel
                        value='1'
                        label={formFieldsTranslation?.publish?.yes}
                        sx={errors.radio ? { color: 'error.main' } : null}
                        control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                      />
                      <FormControlLabel
                        value='0'
                        label={formFieldsTranslation?.publish?.no}
                        sx={errors.radio ? { color: 'error.main' } : null}
                        control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                      />
                    </RadioGroup>
                  )}
                />
                {errors[formField.publish.name] && (
                  <FormHelperText sx={{ color: 'error.main' }} id='validation-basic-radio'>
                    {[errors[formField.publish.name].message]}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
          {formField.enable.visibility && (
            <Grid item xs={12} sm={3}>
              <FormControl error={Boolean(errors.radio)}>
                <FormLabel>{formFieldsTranslation?.enable?.title}</FormLabel>
                <Controller
                  name={formField.enable.name}
                  control={control}
                  rules={formField.enable.rules}
                  render={({ field }) => (
                    <RadioGroup
                      row
                      {...field}
                      aria-label={formField.enable.name}
                      name='validation-basic-radio'
                      error={Boolean(errors[formField.enable.name])}
                    >
                      <FormControlLabel
                        value='1'
                        label={formFieldsTranslation?.enable?.yes}
                        sx={errors.radio ? { color: 'error.main' } : null}
                        control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                      />
                      <FormControlLabel
                        value='0'
                        label={formFieldsTranslation?.enable?.no}
                        sx={errors.radio ? { color: 'error.main' } : null}
                        control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                      />
                    </RadioGroup>
                  )}
                />
                {errors[formField.enable.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
          <Grid item xs={12} sm={3}>
            <FormControl error={Boolean(errors.radio)}>
              <FormLabel>{formFieldsTranslation?.visible?.title}</FormLabel>
              <Controller
                name={formField.visible.name}
                control={control}
                rules={formField.visible.rules}
                render={({ field }) => (
                  <RadioGroup
                    row
                    {...field}
                    aria-label={formField.visible.name}
                    name='validation-basic-radio'
                    error={Boolean(errors[formField.visible.name])}
                  >
                    <FormControlLabel
                      value='1'
                      label={formFieldsTranslation?.visible?.yes}
                      sx={errors.radio ? { color: 'error.main' } : null}
                      control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                    />
                    <FormControlLabel
                      value='0'
                      label={formFieldsTranslation?.visible?.no}
                      sx={errors.radio ? { color: 'error.main' } : null}
                      control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                    />
                  </RadioGroup>
                )}
              />
              {errors[formField.visible.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
