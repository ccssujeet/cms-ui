import {
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { isNonEmptyArray } from 'src/utils'
import RColorPicker from 'src/components/common/input/RColorPicker'
import RTextField from 'src/components/common/input/RTextField'

const TemplateBlock = props => {
  const { visibility, control, errors, formFields } = props
  
  return (
    visibility && (
      <Grid item xs={12}>
        <Grid container spacing={5}>
          {formFields?.template?.name && formFields?.template?.visibility && (
            <Grid item xs={6} sm={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.status)}>{formFields.template.display}</InputLabel>
                <Controller
                  name={formFields.template.name}
                  control={control}
                  rules={formFields.template.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      disabled={formFields.template.disabled}
                      label={formFields.template.display}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors[formFields.template.name])}
                    >
                      {isNonEmptyArray(formFields?.template?.options) ? (
                        formFields?.template?.options?.map((option, index) => {
                          return (
                            <MenuItem key={index} value={option.value}>
                              {option.display}
                            </MenuItem>
                          )
                        })
                      ) : (
                        <MenuItem disabled value={''}>
                          {`No Data Found`}
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formFields.template.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors[formFields.template.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}

          {formFields?.mTemplate?.name && formFields?.mTemplate?.visibility && (
            <Grid item xs={6} sm={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.status)}>{formFields.mTemplate.display}</InputLabel>
                <Controller
                  name={formFields.mTemplate.name}
                  control={control}
                  rules={formFields.mTemplate.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      disabled={formFields.mTemplate.disabled}
                      label={formFields.mTemplate.display}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors[formFields.mTemplate.name])}
                    >
                      {isNonEmptyArray(formFields?.mTemplate?.options) ? (
                        formFields?.mTemplate?.options?.map((option, index) => {
                          return (
                            <MenuItem key={index} value={option.value}>
                              {option.display}
                            </MenuItem>
                          )
                        })
                      ) : (
                        <MenuItem disabled value={''}>
                          {`No Data Found`}
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formFields.template.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors[formFields.template.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}

          {formFields?.templateType?.name && formFields?.templateType?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.status)}>{formFields.templateType.display}</InputLabel>
                <Controller
                  name={formFields.templateType.name}
                  control={control}
                  rules={formFields.templateType.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      disabled={formFields.templateType.disabled}
                      label={formFields.templateType.display}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors[formFields.templateType.name])}
                    >
                      {isNonEmptyArray(formFields?.templateType?.options) ? (
                        formFields?.templateType?.options?.map((option, index) => {
                          return (
                            <MenuItem key={index} value={option.value}>
                              {option.display}
                            </MenuItem>
                          )
                        })
                      ) : (
                        <MenuItem disabled value={''}>
                          {`No Data Found`}
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formFields.templateType.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors[formFields.templateType.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}


          {formFields?.mTemplateType?.name && formFields?.mTemplateType?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.status)}>{formFields.mTemplateType.display}</InputLabel>
                <Controller
                  name={formFields.mTemplateType.name}
                  control={control}
                  rules={formFields.mTemplateType.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      disabled={formFields.mTemplateType.disabled}
                      label={formFields.mTemplateType.display}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors[formFields.mTemplateType.name])}
                    >
                      {isNonEmptyArray(formFields?.mTemplateType?.options) ? (
                        formFields?.mTemplateType?.options?.map((option, index) => {
                          return (
                            <MenuItem key={index} value={option.value}>
                              {option.display}
                            </MenuItem>
                          )
                        })
                      ) : (
                        <MenuItem disabled value={''}>
                          {`No Data Found`}
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formFields.mTemplateType.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors[formFields.mTemplateType.name].message}
                  </FormHelperText>
                )}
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

          {formFields?.dDataCol?.name && formFields?.dDataCol?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.status)}>{formFields.dDataCol.display}</InputLabel>
                <Controller
                  name={formFields.dDataCol.name}
                  control={control}
                  rules={formFields.dDataCol.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      disabled={formFields.dDataCol.disabled}
                      label={formFields.dDataCol.display}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors[formFields.dDataCol.name])}
                    >
                      {isNonEmptyArray(formFields?.dDataCol?.options) ? (
                        formFields?.dDataCol?.options?.map((option, index) => {
                          return (
                            <MenuItem key={index} value={option.value}>
                              {option.display}
                            </MenuItem>
                          )
                        })
                      ) : (
                        <MenuItem disabled value={''}>
                          {`No Data Found`}
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formFields.dDataCol.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors[formFields.dDataCol.name].message}</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
          {formFields?.mDataCol?.name && formFields?.mDataCol?.visibility && (
            <Grid item xs={3} sm={3}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.status)}>{formFields.mDataCol.display}</InputLabel>
                <Controller
                  name={formFields.mDataCol.name}
                  control={control}
                  rules={formFields.mDataCol.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      disabled={formFields.mDataCol.disabled}
                      label={formFields.mDataCol.display}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors[formFields.mDataCol.name])}
                    >
                      {isNonEmptyArray(formFields?.mDataCol?.options) ? (
                        formFields?.mDataCol?.options?.map((option, index) => {
                          return (
                            <MenuItem key={index} value={option.value}>
                              {option.display}
                            </MenuItem>
                          )
                        })
                      ) : (
                        <MenuItem disabled value={''}>
                          {`No Data Found`}
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formFields.mDataCol.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors[formFields.mDataCol.name].message}</FormHelperText>
                )}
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


        </Grid>
      </Grid>
    )
  )
}

export default TemplateBlock
