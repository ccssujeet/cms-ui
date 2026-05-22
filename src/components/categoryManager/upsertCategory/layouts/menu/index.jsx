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
  Radio,
  TextField
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { formField } from '../../Constants'
import { HEADING_STYLE } from 'src/utils/Constants'

const MenuInfo = props => {
  const { setValue, getValues, formFieldsTranslation, sectionTranslation, control, errors } = props

  return (
    <Card>
      <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.menu}</Typography>}></CardHeader>
      <CardContent>
        <Grid container spacing={5}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formField.menu_title.name}
                control={control}
                rules={formField.menu_title.rules}
                render={({ field: { onChange, value } }) => {
                  return (
                    <TextField
                      value={value}
                      label={formFieldsTranslation?.menuTitle}
                      onChange={onChange}
                      onBlur={e => {
                        if (!e.target.value) {
                          setValue(formField.menu_title.name, getValues(formField.frontend_name.name))
                        }
                      }}
                      inputProps={{ maxLength: 25 }}
                      helperText={`${value?.length}/${25}`}
                      error={Boolean(errors[formField.menu_title.name])}
                    />
                  )
                }}
              />
              {errors[formField.menu_title.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formField.position.name}
                control={control}
                rules={formField.position.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    type='number'
                    InputProps={{
                      inputProps: { min: 0 }
                    }}
                    value={value}
                    error={Boolean(errors[formField.position.name])}
                    label={formFieldsTranslation?.position}
                    onChange={onChange}
                  />
                )}
              />
              {errors[formField.position.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={3}>
            <FormControl>
              <FormLabel>{formFieldsTranslation?.showInTopNavBar?.title}</FormLabel>
              <Controller
                name={formField.showInTopNav.name}
                control={control}
                rules={formField.showInTopNav.rules}
                render={({ field }) => (
                  <RadioGroup
                    row
                    {...field}
                    aria-label={formField.showInTopNav.name}
                    name='validation-basic-radio'
                    error={Boolean(errors[formField.showInTopNav.name])}
                  >
                    <FormControlLabel
                      value={true}
                      label={formFieldsTranslation?.showInTopNavBar?.yes}
                      sx={errors.radio ? { color: 'error.main' } : null}
                      control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                    />
                    <FormControlLabel
                      value={false}
                      label={formFieldsTranslation?.showInTopNavBar?.no}
                      sx={errors.radio ? { color: 'error.main' } : null}
                      control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                    />
                  </RadioGroup>
                )}
              />
              {errors[formField.showInTopNav.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControl error={Boolean(errors.radio)}>
              <FormLabel>{formFieldsTranslation?.showInHamburgerMenu?.title}</FormLabel>
              <Controller
                name={formField.showInHamburger.name}
                control={control}
                rules={formField.showInHamburger.rules}
                render={({ field }) => (
                  <RadioGroup
                    row
                    {...field}
                    aria-label={formField.showInHamburger.name}
                    name='validation-basic-radio'
                    error={Boolean(errors[formField.showInHamburger.name])}
                  >
                    <FormControlLabel
                      value={true}
                      label={formFieldsTranslation?.showInHamburgerMenu?.yes}
                      sx={errors.radio ? { color: 'error.main' } : null}
                      control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                    />
                    <FormControlLabel
                      value={false}
                      label={formFieldsTranslation?.showInHamburgerMenu?.no}
                      sx={errors.radio ? { color: 'error.main' } : null}
                      control={<Radio sx={errors.radio ? { color: 'error.main' } : null} />}
                    />
                  </RadioGroup>
                )}
              />
              {errors[formField.showInHamburger.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>This Field is required</FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default MenuInfo
