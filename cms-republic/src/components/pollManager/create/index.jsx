import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import DatePicker from 'react-datepicker'
import { Controller } from 'react-hook-form'
import Repeater from 'src/@core/components/repeater'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { CustomInput, generateAspectRatioImageURL, isNonEmptyObject } from 'src/utils'
import useCreateUpdatePoll from './useCreateUpdatePoll'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import { useTheme } from '@mui/material/styles'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'
import SelectCategory from 'src/components/common/selectCategory'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import { SAVE_MODE } from 'src/utils/Constants'
import {
  CURRENT_DATETIME,
  CUSTOM_DATETIME,
  DATETIME_FORMAT,
  EOD_DATETIME,
  SOD_DATETIME,
  TIME_FORMAT,
  TIME_INTERVALS,
  compareTwoDates,
  getMinDatetime
} from 'src/utils/Date'
import { formFields } from './Constants'

const CreateUpdatePoll = props => {
  const { mode } = props

  const isCreateMode = mode === SAVE_MODE.CREATE

  const theme = useTheme()

  const {
    control,
    errors,
    handleSubmit,
    resetValues,
    setValue,
    getValues,

    pickedMedia,
    setPickedMedia,
    mediaModalType,
    setMediaModalType,
    handleMediaModalClose,
    handleMediaUpload,

    handleSavePollDetails,

    optionCount,
    options,

    color,
    setColor,
    textColor,
    setTextColor,

    addOption,
    removeOption,

    onPollOptionChange,

    loading,

    socialPostPlatforms,
    setSocialPostPlatforms,
    setEditorDescription,

    setCategories,
    setCategoryObject,

    pollTranslation
  } = useCreateUpdatePoll(props)

  const upsertPollTranslation = pollTranslation?.upsert
  const formFieldsTranslation = pollTranslation?.formFields
  const actionPollTranslation = pollTranslation?.action

  return (
    <Card style={{ height: '100%' }}>
      <CardHeader title={upsertPollTranslation?.[mode?.key].title} />
      <CardContent>
        <form noValidate onSubmit={handleSubmit(handleSavePollDetails)}>
          <Grid container spacing={8}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name='title'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      inputProps={{ maxLength: 80 }}
                      required
                      value={value}
                      label={formFieldsTranslation?.title}
                      onChange={(event) => {
                        if (mode === SAVE_MODE.CREATE) {
                          setValue('slug', event?.target?.value)
                        }
                        onChange(event)
                      }}
                      helperText={`${value?.length}/80`}
                      error={Boolean(errors.title)}
                    />
                  )}
                />
                {errors.title && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name='question'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      required
                      multiline
                      rows={2}
                      value={value}
                      label={formFieldsTranslation?.question}
                      onChange={data => {
                        onChange(data)
                      }}
                      error={Boolean(errors.question)}
                    />
                  )}
                />
                {errors.question && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>


            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={12} sx={{ px: 0 }}>
                  <Button
                    size='small'
                    variant='contained'
                    endIcon={<Icon icon={optionCount < 3 ? 'mdi:plus' : `fa-regular:smile-beam`} fontSize={20} />}
                    onClick={addOption}
                  >
                    {optionCount < 3
                      ? actionPollTranslation?.addPollOption
                      : actionPollTranslation?.onlyThreeOptionsAllowed}
                  </Button>
                </Grid>
              </Grid>

              <Repeater count={optionCount}>
                {i => {
                  const isRemoveable = optionCount === 3

                  return (
                    <Box key={i} className='repeater-wrapper' sx={{ my: 5 }} {...(i !== 0 ? { in: true } : {})}>
                      <Grid container style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Grid item xs={isRemoveable ? 11 : 12}>
                          <FormControl fullWidth>
                            <Controller
                              name={`option${i}`}
                              control={control}
                              rules={{ required: true }}
                              render={({ field: { onChange } }) => (
                                <TextField
                                  required
                                  fullWidth
                                  inputProps={{ maxLength: 70 }}
                                  helperText={`${options?.[i]?.title?.length ?? 0}/70`}
                                  label={formFieldsTranslation?.[`option${i + 1}`]}
                                  value={options?.at(i)?.title}
                                  onChange={e => {
                                    onChange(e)
                                    onPollOptionChange('title', e.target.value, i)
                                  }}
                                  error={Boolean(errors[`option${i}`])}
                                />
                              )}
                            />
                            {errors[`option${i}`] && (
                              <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                        {isRemoveable && (
                          <Grid item xs={1} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <Icon
                              icon='mdi:close'
                              style={{ cursor: 'pointer' }}
                              onClick={() => {
                                removeOption(i)
                              }}
                              fontSize={20}
                            />
                          </Grid>
                        )}
                      </Grid>
                    </Box>
                  )
                }}
              </Repeater>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name='description'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <RepublicEditor
                      placeholder={formFieldsTranslation?.description}
                      height={'200px'}
                      value={value}
                      onChange={data => {
                        onChange(data)
                        setEditorDescription(data)
                      }}
                      error={Boolean(errors.description)}
                    />
                  )}
                />
                {errors.description && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name='slug'
                  control={control}
                  rules={{
                    required: 'Please enter slug',
                    pattern: {
                      value: /^[^/]*$/,
                      message: `'/' not allowed`
                    }
                  }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      disabled={mode?.type === SAVE_MODE.UPDATE.type}
                      required
                      label={`${formFieldsTranslation?.slug}`}
                      value={value}
                      onChange={onChange}
                      error={Boolean(errors.slug)}
                    />
                  )}
                />
                {errors.slug && <FormHelperText sx={{ color: 'error.main' }}>{errors.slug.message}</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={3}>
              <FormControl fullWidth>
                <Controller
                  name={'image'}
                  control={control}
                  rules={{ required: false }}
                  render={() => (
                    <Button
                      sx={{ height: '100%', borderRadius: '7px' }}
                      component='label'
                      color='primary'
                      variant='outlined'
                      onClick={() => {
                        setMediaModalType(MediaModalModeType.IMAGE)
                      }}
                    >
                      {formFieldsTranslation?.uploadThumbnailImage}
                    </Button>
                  )}
                />
                {errors.image && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.image?.message}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            {isNonEmptyObject(pickedMedia?.image) && (
              <Grid item xs={3}>
                <img
                  src={generateAspectRatioImageURL(pickedMedia.image)}
                  alt='Thumbnail Preview'
                  style={{ width: '100%', height: 'auto' }}
                />
              </Grid>
            )}

            <Grid item xs={6}>
              <FormControl fullWidth>
                <Controller
                  name='hashtag'
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      required
                      value={value}
                      label={formFieldsTranslation?.hashTag}
                      onChange={onChange}
                      error={Boolean(errors.hashtag)}
                    />
                  )}
                />
                {errors.hashtag && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid item xs={3}>
              <FormControl fullWidth>
                <Controller
                  name='startDate'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <DatePickerWrapper>
                      <DatePicker
                        showTimeSelect
                        value={value}
                        selected={value}
                        timeIntervals={TIME_INTERVALS}
                        timeFormat={TIME_FORMAT}
                        minDate={CURRENT_DATETIME}
                        minTime={getMinDatetime(value)}
                        maxTime={EOD_DATETIME}
                        dateFormat={DATETIME_FORMAT}
                        onChange={datetime => {
                          onChange(datetime)
                          setValue('startDate', datetime)
                        }}
                        error={Boolean(errors.startDate)}
                        customInput={
                          <CustomInput
                            onChange={datetime => {
                              onChange(datetime)
                            }}
                            label={formFieldsTranslation?.startDateTime}
                            error={Boolean(errors.startDate)}
                          />
                        }
                      />
                    </DatePickerWrapper>
                  )}
                />
                {errors.startDate && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={3}>
              <FormControl fullWidth>
                <Controller
                  name='endDate'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => {
                    const startDateValue = getValues('startDate')

                    return (
                      <DatePickerWrapper>
                        <DatePicker
                          showTimeSelect
                          disabled={!startDateValue}
                          selected={value}
                          timeIntervals={TIME_INTERVALS}
                          timeFormat={TIME_FORMAT}
                          minDate={startDateValue ? CUSTOM_DATETIME(startDateValue) : CURRENT_DATETIME}
                          minTime={
                            value === '' || compareTwoDates(startDateValue, value)
                              ? CUSTOM_DATETIME(startDateValue)
                              : SOD_DATETIME
                          }
                          maxTime={EOD_DATETIME}
                          dateFormat={DATETIME_FORMAT}
                          onChange={datetime => {
                            onChange(datetime)
                          }}
                          error={Boolean(errors.endDate)}
                          customInput={
                            <CustomInput
                              onChange={datetime => {
                                onChange(datetime)
                              }}
                              label={`${formFieldsTranslation?.endDateTime}`}
                              error={Boolean(errors.endDate)}
                            />
                          }
                        />
                      </DatePickerWrapper>
                    )
                  }}
                />
                {errors.endDate && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid item xs={6}>
              <SelectCategory
                setSelectedCategories={setCategories}
                setCategoryObject={setCategoryObject}
                control={control}
                errors={errors}
                handleSubmit={handleSubmit}
                categoryFieldConfig={formFields?.categories?.config}
                gridStyle={{
                  l1: { xs: 12 }
                }}
              />
            </Grid>

            <Grid item xs={3}>
              <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                <Controller
                  name={'colorCode'}
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      label={formFieldsTranslation?.pollHeaderBackgroundColor?.title}
                      type='color'
                      value={value}
                      onChange={event => {
                        onChange(event)
                        setColor(event.target.value)
                      }}
                      helperText={formFieldsTranslation?.pollHeaderBackgroundColor?.helperText(value)}
                      InputProps={{
                        style: {
                          color: theme.palette.getContrastText(color)
                        }
                      }}

                    // disabled={categories?.l1}
                    />
                  )}
                />
              </FormControl>
            </Grid>

            <Grid item xs={3}>
              <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                <Controller
                  name={'textColor'}
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      label={formFieldsTranslation?.pollHeaderTextColor?.title}
                      type='color'
                      value={value}
                      onChange={event => {
                        onChange(event)
                        setTextColor(event.target.value)
                      }}
                      helperText={formFieldsTranslation?.pollHeaderTextColor?.helperText(value)}
                      InputProps={{
                        style: {
                          color: theme.palette.getContrastText(textColor)
                        }
                      }}

                    // disabled={categories?.l1}
                    />
                  )}
                />
              </FormControl>
            </Grid>


            <Grid item xs={3}>
              <FormControl>
                <Controller
                  name='isvisible'
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      label={formFieldsTranslation?.visibility(value)}
                      sx={errors.isvisible ? { color: 'error.main' } : null}
                      control={
                        <Checkbox
                          checked={value}
                          onChange={onChange}
                          sx={errors.isvisible ? { color: 'error.main' } : null}
                        />
                      }
                    />
                  )}
                />
                {errors.isvisible && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={3}>
              <FormControl>
                <Controller
                  name='is_result_visible'
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      label={formFieldsTranslation?.showResult}
                      sx={errors?.is_result_visible ? { color: 'error.main' } : null}
                      control={
                        <Checkbox
                          checked={value}
                          onChange={onChange}
                          sx={errors?.is_result_visible ? { color: 'error.main' } : null}
                        />
                      }
                    />
                  )}
                />
                {errors?.is_result_visible && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>


            {false && (
              <Grid item xs={3}>
                <FormControl>
                  <Controller
                    name='ispublish'
                    control={control}
                    rules={{ required: false }}
                    render={({ field: { value, onChange } }) => (
                      <FormControlLabel
                        label={formFieldsTranslation?.publish}
                        sx={errors.ispublish ? { color: 'error.main' } : null}
                        control={
                          <Checkbox
                            checked={value}
                            onChange={onChange}
                            sx={errors.ispublish ? { color: 'error.main' } : null}
                          />
                        }
                      />
                    )}
                  />
                  {errors.ispublish && (
                    <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            )}
            {false && (
              <Grid item xs={12}>
                <Typography variant='h6'>Select Social Platforms</Typography>
                <FormGroup>
                  {socialPostPlatforms.map((platform, index) => {
                    return (
                      <FormControlLabel
                        key={index}
                        sx={{ width: 'max-content' }}
                        control={
                          <Checkbox
                            checked={platform.checked}
                            onChange={event => {
                              if (platform.title) {
                                const updatedPlatform = { ...socialPostPlatforms[index], checked: event.target.checked }

                                const updatedPalforms = socialPostPlatforms.map((eachPlatform, eachIndex) =>
                                  eachIndex === index ? updatedPlatform : eachPlatform
                                )
                                setSocialPostPlatforms(updatedPalforms)
                              }
                            }}
                          />
                        }
                        label={platform.title}
                      />
                    )
                  })}
                </FormGroup>
              </Grid>
            )}

            {isCreateMode && (
              <Grid item xs={2}>
                <Button
                  fullWidth
                  type='reset'
                  onClick={() => {
                    resetValues(false)
                  }}
                  variant='outlined'
                >
                  {actionPollTranslation?.reset}
                </Button>
              </Grid>
            )}

            <Grid item xs={12}>
              <Button
                fullWidth
                sx={{ width: 'fit-content', px: '100px', borderRadius: '7px' }}
                disabled={loading}
                type='submit'
                variant='contained'
              >
                {actionPollTranslation?.[mode?.key]}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>

      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleMediaUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />

    </Card>
  )
}

export default CreateUpdatePoll
