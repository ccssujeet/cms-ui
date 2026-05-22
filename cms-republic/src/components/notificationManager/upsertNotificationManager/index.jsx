import {
  Button,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  FormControl,
  FormHelperText,
  Grid,
  Switch,
  IconButton,
  Stack,
  TextField,
  InputLabel,
  Select,
  MenuItem,
  Autocomplete
} from '@mui/material'
import { Controller } from 'react-hook-form'
import Icon from 'src/@core/components/icon'
import { PLATFORM, getFormFields, getImageUrl, notificationTypeProperties } from './Constants'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import { CustomInput, deactivatedLabel, getOptionalOrMandatoryLabel, getTextFromHtml } from 'src/utils'
import useUpsertNotifications from './useUpsertNotification'

import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import DatePicker from 'react-datepicker'
import SelectState from 'src/components/common/selectState'
import SelectCity from 'src/components/common/selectCity'
import SelectTopic from './SelectTopic'
import RepublicSpinner from 'src/components/common/spinner'
import {
  CURRENT_DATETIME,
  DATETIME_FORMAT,
  EOD_DATETIME,
  TIME_FORMAT,
  TIME_INTERVALS,
  getMinDatetime
} from 'src/utils/Date'
import SelectPlatform from './SelectPlatform'

const NotifcationUpsertModal = props => {
  const { open, mode } = props

  const {
    loading,

    control,
    errors,
    handleSubmit,
    watch,
    reset,
    onSubmit,
    setValue,

    formFields,
    setFormFields,

    polls,

    handleCloseAndResetStates,

    selectedStateAndCity,
    setSelectedStateAndCity,

    mediaModalType,
    setMediaModalType,

    handleMediaModalClose,
    handleImageUpload,
    pickedMedia,
    setPickedMedia,

    notificationTranslation,
    topics
  } = useUpsertNotifications(props)

  const formFieldsTranslation = notificationTranslation?.formField
  const platforms = Object.values(PLATFORM)

  return (
    <Dialog open={open} maxWidth='lg' fullWidth>
      <DialogTitle>
        <Stack direction={'row'} gap={3}>
          {notificationTranslation?.upsert?.[mode?.key]?.title}
          {formFields?.active.visibility && (
            <>
              <FormControl>
                <Controller
                  name={formFields.active.name}
                  control={control}
                  rules={formFields?.active.rules}
                  render={({ field: { value, onChange } }) => (
                    <Switch
                      checked={value}
                      onChange={event => {
                        onChange(event)
                      }}
                    />
                  )}
                />
                {errors[formFields?.active.name] && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </>
          )}
        </Stack>

        <IconButton
          size='small'
          onClick={handleCloseAndResetStates}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <CardContent spacing={2}>
          <form noValidate>
            <Grid container spacing={5}>


              {formFields.url.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={formFields.url.name}
                      control={control}
                      rules={formFields.url.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          required={formFields?.url?.rules?.required}
                          value={value}
                          label={formFieldsTranslation?.url}
                          onChange={onChange}
                          error={Boolean(errors[formFields.url.name])}
                        />
                      )}
                    />
                    {errors[formFields.url.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formFields.url.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {formFields.type.visibility && (
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <InputLabel error={Boolean(errors?.[formFields.type.name])}>{formFieldsTranslation?.type}</InputLabel>
                    <Controller
                      name={formFields.type.name}
                      control={control}
                      rules={formFields.type.rules}
                      render={({ field: { value, onChange } }) => (
                        <Select
                          value={value}
                          disabled={formFields.type.disabled}
                          label={formFieldsTranslation?.type}
                          onChange={(event) => {
                            onChange(event)
                            setFormFields(getFormFields(event.target.value))
                          }}
                        >
                          {
                            Object.values(notificationTypeProperties)?.map((eachItem, index) => {
                              return <MenuItem key={index} value={eachItem?.key}>{eachItem?.display}</MenuItem>
                            })
                          }

                        </Select>
                      )}
                    />
                    {errors[formFields.type.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formFields.type.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {formFields?.platform?.visibility && (
                <Grid item xs={6}>
                  <SelectPlatform
                    multiple
                    name={formFields?.platform?.name}
                    control={control}
                    rules={formFields?.platform?.rules}
                    errors={errors}
                    options={platforms}
                    handleToggleSelectAll={platformList => {
                      if (watch(formFields.platform.name)?.length === platforms?.length) {
                        setValue(formFields.platform.name, [])
                      } else {
                        setValue(formFields.platform.name, platformList)
                      }
                    }}
                    checkedSelectAll={watch(formFields.platform.name)?.length === platforms?.length}
                  />
                </Grid>
              )}

              {formFields.schedule.visibility && (
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={formFields?.schedule?.name}
                      control={control}
                      rules={formFields?.schedule?.rules}
                      render={({ field: { value, onChange } }) => (
                        <DatePickerWrapper>
                          <DatePicker
                            selected={value ? new Date(value) : ''}
                            showTimeSelect
                            timeFormat={TIME_FORMAT}
                            timeIntervals={TIME_INTERVALS}
                            minDate={CURRENT_DATETIME}
                            minTime={getMinDatetime(value)}
                            maxTime={EOD_DATETIME}
                            dateFormat={DATETIME_FORMAT}
                            onChange={datetime => {
                              onChange(datetime)
                            }}
                            error={Boolean(errors[formFields.schedule.name])}
                            customInput={
                              <CustomInput
                                label={formFieldsTranslation?.selectDataTime}
                                error={Boolean(errors.publishDateTime)}
                              />
                            }
                          />
                        </DatePickerWrapper>
                      )}
                    />
                    {errors[formFields?.schedule?.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {formFields.poll.visibility && (
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={formFields?.poll?.name}
                      control={control}
                      rules={formFields?.poll?.rules}
                      render={({ field: { value, onChange } }) => (
                        <Autocomplete
                          fullWidth
                          value={value || null}
                          getOptionDisabled={pollId =>
                            polls?.data?.findIndex(eachPoll => eachPoll._id === pollId && eachPoll?.isvisible) ===
                            -1
                          }
                          options={polls?.data?.map(eachPoll => eachPoll?._id) ?? []}
                          getOptionLabel={pollId =>
                            getTextFromHtml(polls?.data?.find(eachPoll => eachPoll._id === pollId)?.question) ?? ''
                          }
                          renderOption={(props, pollId) => {
                            const pollDetails = polls?.data?.find(eachUser => eachUser?._id === pollId)

                            return (
                              <li {...props} key={pollDetails?._id}>
                                {deactivatedLabel(getTextFromHtml(pollDetails?.question), pollDetails?.isvisible)}
                              </li>
                            )
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              error={Boolean(errors[formFields?.poll?.name])}
                              label={getOptionalOrMandatoryLabel(
                                formFieldsTranslation?.poll,
                                !formFields?.poll?.rules?.required
                              )}
                            />
                          )}
                          onChange={(_, pollId) => onChange(pollId)}
                        />
                      )}
                    />
                    {errors[formFields?.poll?.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formFields?.poll?.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {formFields?.topic?.visibility && (
                <Grid item xs={6}>
                  <SelectTopic
                    multiple
                    name={formFields?.topic?.name}
                    control={control}
                    rules={formFields?.topic?.rules}
                    errors={errors}
                    options={topics ?? []}
                    required={formFields?.topic?.rules?.required}
                    handleToggleSelectAll={allTopics => {
                      if (watch(formFields.topic.name)?.length === topics?.length) {
                        setValue(formFields.topic.name, [])
                      } else {
                        setValue(formFields.topic.name, allTopics)
                      }
                    }}
                    checkedSelectAll={watch(formFields.topic.name)?.length === topics?.length}
                    />
                </Grid>
              )}

              {formFields.title.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={formFields.title.name}
                      control={control}
                      rules={formFields.title.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          required={formFields?.title?.rules?.required}
                          value={value}
                          label={formFieldsTranslation?.title}
                          onChange={onChange}
                          error={Boolean(errors[formFields.title.name])}
                          helperText={`${value?.length || 0}/${formFields?.title?.rules?.maxLength?.value || 40 }`}
                        />
                      )}
                    />
                    {errors[formFields.title.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formFields.title.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {formFields.description.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={formFields.description.name}
                      control={control}
                      rules={formFields.description.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          required={formFields?.description?.rules?.required}
                          value={value}
                          rows={3}
                          multiline
                          label={formFieldsTranslation?.description}
                          onChange={onChange}
                          error={Boolean(errors[formFields.description.name])}
                        />
                      )}
                    />
                    {errors[formFields.description.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formFields.description.name].message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {formFields.state.visibility && (
                <Grid item xs={6}>
                  <SelectState
                    name={formFields?.state?.name}
                    control={control}
                    errors={errors}
                    rules={formFields?.state?.rules}
                    onChangeHandler={state => {
                      setSelectedStateAndCity({
                        state: state
                      })
                      reset(formValues => ({
                        ...formValues,
                        city: ''
                      }))
                    }}
                  />
                </Grid>
              )}

              {formFields.city.visibility && (
                <Grid item xs={6}>
                  <SelectCity
                    name={formFields?.city?.name}
                    rules={formFields?.city?.rules}
                    control={control}
                    errors={errors}
                    selectedState={selectedStateAndCity?.state}
                    onChangeHandler={city => {
                      setSelectedStateAndCity(prevValue => ({ ...prevValue, city: city }))
                    }}
                  />
                </Grid>
              )}

              {/* Image */}
              {formFields?.image.visibility && (
                <Grid item xs={3}>
                  <FormControl>
                    <Button
                      component='label'
                      color='primary'
                      variant='outlined'
                      onClick={() => {
                        setMediaModalType(MediaModalModeType.IMAGE)
                      }}
                    >
                      {notificationTranslation?.action?.uploadThumbnailImage}
                    </Button>
                  </FormControl>
                </Grid>
              )}

              <Grid item xs={3}>
                {pickedMedia?.image && (
                  <img
                    src={getImageUrl(pickedMedia?.image)}
                    alt='Thumbnail Preview'
                    style={{ width: '100%', height: 'auto' }}
                  />
                )}
              </Grid>
            </Grid>
          </form>

          <MediaModal
            mode={mediaModalType}
            handleClose={handleMediaModalClose}
            handleUpload={handleImageUpload}
            pickedMedia={pickedMedia}
            setPickedMedia={setPickedMedia}
          />
        </CardContent>
      </DialogContent>
      <DialogActions>
        <Grid container style={{ justifyContent: 'end', marginTop: 15 }}>
          <Grid item xs={2}>
            <Button fullWidth variant='contained' color='secondary' onClick={handleSubmit(onSubmit)}>
              {watch(formFields?.schedule?.name)
                ? notificationTranslation?.action?.schedule
                : notificationTranslation?.action?.[mode?.key]}
            </Button>
          </Grid>
        </Grid>
      </DialogActions>
      <RepublicSpinner open={loading} />
    </Dialog>
  )
}

export default NotifcationUpsertModal
