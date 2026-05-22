import {
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { isNonEmptyArray } from 'src/utils'
import TemplateBlock from './TemplateBlock'

const CommonFields = props => {
  const { visibility, control, errors, formFields } = props

  return (
    visibility && (
      <>
        <TemplateBlock control={control} errors={errors} formFields={formFields} visibility={visibility} />
        {formFields?.title?.name && formFields?.title?.visibility && (
          <Grid item xs={6}>
            <FormControl fullWidth>
              <Controller
                name={formFields?.title?.name}
                control={control}
                rules={formFields?.title?.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={value}
                    disabled={formFields?.title?.disabled}
                    label={formFields?.title?.display}
                    onChange={onChange}
                    error={Boolean(errors[formFields?.title?.name])}
                  />
                )}
              />
              {errors[formFields?.title?.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors[formFields?.title?.name]?.message}</FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}

        {formFields?.subTitle?.name && formFields?.subTitle?.visibility && (
          <Grid item xs={6}>
            <FormControl fullWidth>
              <Controller
                name={formFields?.subTitle?.name}
                control={control}
                rules={formFields?.subTitle?.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={value}
                    disabled={formFields?.subTitle?.disabled}
                    label={formFields?.subTitle?.display}
                    onChange={onChange}
                    error={Boolean(errors[formFields?.subTitle?.name])}
                  />
                )}
              />
              {errors[formFields?.subTitle?.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formFields?.subTitle?.name]?.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}

        {formFields?.moreUrl?.name && formFields?.moreUrl?.visibility && (
          <Grid item xs={6}>
            <FormControl fullWidth>
              <Controller
                name={formFields?.moreUrl?.name}
                control={control}
                rules={formFields?.moreUrl?.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={value}
                    disabled={formFields?.moreUrl?.disabled}
                    label={formFields?.moreUrl?.display}
                    onChange={onChange}
                    error={Boolean(errors[formFields?.moreUrl?.name])}
                  />
                )}
              />
              {errors[formFields?.moreUrl?.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formFields?.moreUrl?.name]?.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}

        {formFields?.sectionName?.name && formFields?.sectionName?.visibility && (
          <Grid item xs={6} sm={6}>
            <FormControl fullWidth>
              <Controller
                name={formFields.sectionName.name}
                control={control}
                rules={formFields.sectionName.rules}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    disabled={formFields.sectionName.disabled}
                    value={value}
                    label={formFields.sectionName.display}
                    onChange={onChange}
                    error={Boolean(errors[formFields.sectionName.name])}
                  />
                )}
              />
              {errors[formFields.sectionName.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formFields.sectionName.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}

        {formFields?.storyType?.name && formFields?.storyType?.visibility && (
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel error={Boolean(errors.status)}>{formFields.storyType.display}</InputLabel>
              <Controller
                name={formFields.storyType.name}
                control={control}
                rules={formFields.storyType.rules}
                render={({ field: { value, onChange } }) => (
                  <Select
                    disabled={formFields.storyType.disabled}
                    label={formFields.storyType.display}
                    value={value}
                    onChange={onChange}
                    error={Boolean(errors[formFields.storyType.name])}
                  >
                    {/* TODO Need to add this into story type const  */}
                    <MenuItem label={'All types of story'} value={'ALL'}>
                      {'All types of story'}
                    </MenuItem>
                    {isNonEmptyArray(formFields?.storyType?.options) ? (
                      formFields?.storyType?.options?.map((option, index) => {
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
              {errors[formFields.storyType.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formFields.storyType.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}

        {formFields?.contentType?.name && formFields?.contentType?.visibility && (
          <Grid item xs={6} sm={6}>
            <FormControl fullWidth>
              <InputLabel error={Boolean(errors.status)}>{formFields.contentType.display}</InputLabel>
              <Controller
                name={formFields.contentType.name}
                control={control}
                rules={formFields.contentType.rules}
                render={({ field: { value, onChange } }) => (
                  <Select
                    disabled={formFields.contentType.disabled}
                    label={formFields.contentType.display}
                    value={value}
                    onChange={onChange}
                    error={Boolean(errors[formFields.contentType.name])}
                  >
                    {isNonEmptyArray(formFields?.contentType?.options) ? (
                      formFields?.contentType?.options?.map((option, index) => {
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
              {errors[formFields.contentType.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formFields.contentType.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}

        {formFields?.widgetType?.name && formFields?.widgetType?.visibility && (
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel error={Boolean(errors.status)}>{formFields.widgetType.display}</InputLabel>
              <Controller
                name={formFields.widgetType.name}
                control={control}
                rules={formFields.widgetType.rules}
                render={({ field: { value, onChange } }) => (
                  <Select
                    disabled={formFields.widgetType.disabled}
                    label={formFields.widgetType.display}
                    value={value}
                    onChange={onChange}
                    error={Boolean(errors[formFields.widgetType.name])}
                  >
                    {isNonEmptyArray(formFields?.widgetType?.options) ? (
                      formFields?.widgetType?.options?.map((option, index) => {
                        return (
                          <MenuItem key={index} value={option.type}>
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
              {errors[formFields.widgetType.name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[formFields.widgetType.name].message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        )}


      </>
    )
  )
}

export default CommonFields
