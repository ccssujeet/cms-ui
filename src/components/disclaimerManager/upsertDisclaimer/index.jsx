import {
  Autocomplete,
  Button,
  Card,
  CardActions,
  CardContent,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  Switch,
  TextField
} from '@mui/material'
import { Controller } from 'react-hook-form'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import DatePicker from 'react-datepicker'

import { useUpsertDisclaimer } from './useUpsertDisclaimer'
import { CustomInput } from 'src/utils'
import { FORMFIELDS } from './Constants'
import SelectCategory from 'src/components/common/selectCategory'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'

const DisclaimerUpsert = props => {
  const { mode } = props

  const {
    control,
    handleSubmit,
    errors,
    setValue,
    onSubmit,

    authors,
    tags,

    setDisclaimerDescription,

    resetForm,

    handleTagsChange,
    selectedTags,

    handleAuthorChange,
    selectedAuthors,

    disclaimerTranslation
  } = useUpsertDisclaimer(props)

  const formFieldsTranslation = disclaimerTranslation?.formFields
  const upsertTranslation = disclaimerTranslation?.upsert
  const actionTranslation = disclaimerTranslation?.action

  return (
    <>
        <Card>
        <Grid sx={{margin:'10px'}}>
          {upsertTranslation?.[mode?.key]?.title}
        </Grid>
          <CardContent>
            <form noValidate>
              <Grid container spacing={5}>
                {FORMFIELDS?.title?.visibility && (
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <Controller
                        name={FORMFIELDS.title.name}
                        control={control}
                        rules={FORMFIELDS?.title?.rules}
                        render={({ field: { value, onChange } }) => (
                          <TextField
                            value={value}
                            label={formFieldsTranslation?.title}
                            onChange={onChange}
                            error={Boolean(errors[FORMFIELDS.title.name])}
                          />
                        )}
                      />
                      {errors[FORMFIELDS.title.name] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors[FORMFIELDS.title.name].message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={FORMFIELDS.author_id.name}
                      control={control}
                      rules={FORMFIELDS.author_id.rules}
                      render={({ field: { value, onChange } }) => (
                        <Autocomplete
                          multiple
                          disableCloseOnSelect
                          value={selectedAuthors}
                          onChange={handleAuthorChange}
                          options={authors?.data?.map(eachItem => eachItem?._id) ?? []}
                          error={Boolean(errors.author_id)}
                          renderInput={params => <TextField {...params} label={formFieldsTranslation?.author} />}
                          getOptionLabel={id => authors?.data?.find(tag => tag._id === id)?.firstName ?? ''}
                        />
                      )}
                    />
                    {errors[FORMFIELDS.author_id.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[FORMFIELDS.author_id.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                {FORMFIELDS?.tag_id?.visibility && (
                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <Controller
                        name={FORMFIELDS.tag_id.name}
                        control={control}
                        rules={FORMFIELDS.tag_id.rules}
                        render={() => (
                          <Autocomplete
                            multiple
                            value={selectedTags}
                            disableCloseOnSelect
                            onChange={handleTagsChange}
                            options={tags?.data?.map(eachItem => eachItem?._id) ?? []}
                            error={Boolean(errors.tag_id)}
                            renderInput={params => <TextField {...params} label={formFieldsTranslation?.tags} />}
                            getOptionLabel={id => tags?.data?.find(tag => tag._id === id)?.name ?? ''}
                          />
                        )}
                      />
                      {errors[FORMFIELDS.tag_id.name] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors[FORMFIELDS.tag_id.name].message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}

                {FORMFIELDS.categories.visibility && (
                  <Grid item xs={12}>
                    <SelectCategory
                      multiple
                      disableCloseOnSelect
                      categoryFieldConfig={FORMFIELDS.categories.config}
                      handleSubmit={handleSubmit}
                      control={control}
                      errors={errors}
                      setValue={setValue}
                      gridStyle={{
                        l1: {
                          xs: 12
                        }
                      }}
                    />
                  </Grid>
                )}

                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={FORMFIELDS?.valid_from?.name}
                      control={control}
                      rules={FORMFIELDS?.valid_from?.rules}
                      render={({ field: { value, onChange } }) => (
                        <DatePickerWrapper>
                          <DatePicker
                            showTimeSelect
                            timeFormat='HH:mm'
                            timeIntervals={15}
                            selected={value ? new Date(value) : ''}
                            dateFormat='MM/dd/yyyy h:mm aa'
                            onChange={datetime => {
                              onChange(datetime)
                            }}
                            error={Boolean(errors.startDate)}
                            customInput={
                              <CustomInput
                                onChange={datetime => {
                                  onChange(datetime)
                                }}
                                label={formFieldsTranslation?.validForm}
                              />
                            }
                          />
                        </DatePickerWrapper>
                      )}
                    />
                    {errors[FORMFIELDS?.valid_from?.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={FORMFIELDS?.valid_till?.name}
                      control={control}
                      rules={FORMFIELDS?.valid_till?.rules}
                      render={({ field: { value, onChange } }) => (
                        <DatePickerWrapper>
                          <DatePicker
                            showTimeSelect
                            timeFormat='HH:mm'
                            timeIntervals={15}
                            selected={value ? new Date(value) : ''}
                            dateFormat='MM/dd/yyyy h:mm aa'
                            onChange={datetime => {
                              onChange(datetime)
                            }}
                            error={Boolean(errors.startDate)}
                            customInput={
                              <CustomInput
                                onChange={datetime => {
                                  onChange(datetime)
                                }}
                                label={formFieldsTranslation?.validTill}
                              />
                            }
                          />
                        </DatePickerWrapper>
                      )}
                    />
                    {errors[FORMFIELDS?.valid_till?.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[FORMFIELDS?.valid_till?.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={FORMFIELDS.footer_content.name}
                      control={control}
                      rules={FORMFIELDS.footer_content.rules}
                      render={({ field: { value, onChange } }) => (
                        <RepublicEditor
                          placeholder={formFieldsTranslation?.disclaimer}
                          height={'200px'}
                          value={value}
                          onChange={data => {
                            onChange(data)
                            setDisclaimerDescription(data)
                          }}
                          error={Boolean(errors[FORMFIELDS.footer_content.name])}
                        />
                      )}
                    />
                    {errors[FORMFIELDS.footer_content.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[FORMFIELDS.footer_content.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={6}>
                  <InputLabel error={Boolean(errors[FORMFIELDS?.isActive.name])}>
                    {formFieldsTranslation?.status}
                  </InputLabel>
                  <FormControl>
                    <Controller
                      name={FORMFIELDS.isActive.name}
                      control={control}
                      rules={FORMFIELDS?.isActive.rules}
                      render={({ field: { value, onChange } }) => (
                        <Switch
                          checked={value}
                          onChange={event => {
                            onChange(event)
                          }}
                        />
                      )}
                    />
                    {errors[FORMFIELDS?.isActive.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[FORMFIELDS?.isActive?.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      <CardActions>
        <Grid container spacing={5} justifyContent={'end'}>
          <Grid item xs={2}>
            <Button fullWidth type='reset' variant='outlined' color='secondary' onClick={() => resetForm()}>
              {actionTranslation?.reset}
            </Button>
          </Grid>
          <Grid item xs={2}>
            <Button fullWidth onClick={handleSubmit(onSubmit)} variant='contained'>
              {actionTranslation?.save}
            </Button>
          </Grid>
        </Grid>
      </CardActions>
    </>

  )
}

export default DisclaimerUpsert
