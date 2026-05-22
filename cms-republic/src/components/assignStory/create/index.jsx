import {
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@mui/material'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import DatePicker from 'react-datepicker'
import { Controller } from 'react-hook-form'
import useAssignStory from './useAssignStory'
import { CustomInput, generateSlug, getOptionalOrMandatoryLabel } from 'src/utils'
import { NEWS_TYPE, STORY_TYPE, USER_ROLE } from 'src/utils/Constants'
import {
  CURRENT_DATETIME,
  DATETIME_FORMAT,
  EOD_DATETIME,
  TIME_FORMAT,
  TIME_INTERVALS,
  getMinDatetime
} from 'src/utils/Date'
import SelectCategory from 'src/components/common/selectCategory'
import { formFields } from './constants'
import RepublicSpinner from 'src/components/common/spinner'
import { CardStyle } from 'src/components/writingStory/utils'
import SelectUser from 'src/components/common/selecteUser'
import RepublicTagsInput from 'src/components/common/republicTagsInput'
import { MODULE } from 'src/translations/constants'

const AssignStory = () => {
  const {
    loading,
    setLoading,

    control,
    errors,
    handleSubmit,
    onSubmit,
    reset,
    setValue,
    watch,

    setLevelCategories,

    // Categories Setter
    setCategories,
    setCategoryObject,

    // User List
    userListResponse,

    storyWritingTranslation,
    commonFieldsTranslation
  } = useAssignStory()

  const sectionTranslation = storyWritingTranslation?.section
  const formFieldsTranslation = storyWritingTranslation?.formFields
  const actionsTranslation = storyWritingTranslation?.[MODULE.assignment]?.action

  return (
    <>
      <form noValidate>
        <Grid container spacing={8}>
          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.publishDateTime?.title}
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <Controller
                        name='publishedDateTime'
                        control={control}
                        rules={{ required: false }}
                        render={({ field: { value, onChange } }) => (
                          <DatePickerWrapper>
                            <DatePicker
                              portalId='root'
                              showTimeSelect
                              selected={value}
                              timeFormat={TIME_FORMAT}
                              timeIntervals={TIME_INTERVALS}
                              minDate={CURRENT_DATETIME}
                              minTime={getMinDatetime(value)}
                              maxTime={EOD_DATETIME}
                              dateFormat={DATETIME_FORMAT}
                              popperPlacement={'bottom-start'}
                              onChange={e => onChange(e)}
                              error={Boolean(errors.publishedDateTime)}
                              customInput={
                                <CustomInput
                                  onChange={onChange}
                                  label={`${formFieldsTranslation?.publishDateTime} (optional)`}
                                />
                              }
                            />
                          </DatePickerWrapper>
                        )}
                      />
                      {errors.publishedDateTime && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.category?.title}
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <InputLabel error={Boolean(errors.storyType)}>{formFieldsTranslation?.storyType}</InputLabel>
                      <Controller
                        name='storyType'
                        control={control}
                        rules={{ required: true }}
                        render={({ field: { value, onChange } }) => (
                          <Select
                            value={value}
                            label={formFieldsTranslation?.storyType}
                            error={Boolean(errors.storyType)}
                            onChange={event => {
                              onChange(event)
                              reset(formValues => ({
                                ...formValues,
                                categoryL1: null,
                                categoryL2: null,
                                categoryL3: null,
                                categoryL4: null
                              }))
                            }}
                          >
                            {Object.values(STORY_TYPE)
                              ?.filter(story => story?.assignStory?.visibility)
                              ?.map((story, index) => (
                                <MenuItem key={index} value={story.value}>
                                  {story.display}
                                </MenuItem>
                              ))}
                          </Select>
                        )}
                      />
                      {errors.storyType && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <InputLabel error={Boolean(errors.newsType)}>{formFieldsTranslation?.newsType}</InputLabel>
                      <Controller
                        name='newsType'
                        control={control}
                        rules={{ required: true }}
                        render={({ field: { value, onChange } }) => (
                          <Select
                            value={value}
                            label={formFieldsTranslation?.newsType}
                            error={Boolean(errors.newsType)}
                            onChange={onChange}
                          >
                            {Object.values(NEWS_TYPE).map((eachNews, index) => (
                              <MenuItem key={index} value={eachNews.value}>
                                {eachNews.display(commonFieldsTranslation)}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                      {errors.newsType && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={6}>
                    <SelectUser
                      userList={userListResponse}
                      name={'author'}
                      control={control}
                      errors={errors}
                      rules={{ required: 'This field is required' }}
                      label={getOptionalOrMandatoryLabel(formFieldsTranslation?.author, false)}
                      roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <SelectUser
                      userList={userListResponse}
                      name={'writer'}
                      control={control}
                      errors={errors}
                      rules={{ required: 'This field is required' }}
                      label={getOptionalOrMandatoryLabel(formFieldsTranslation?.assignTo, false)}
                      roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <SelectCategory
                      setLoading={setLoading}
                      setSelectedCategories={setCategories}
                      setCategoryObject={setCategoryObject}
                      setLevelCategories={setLevelCategories}
                      watch={watch}
                      control={control}
                      errors={errors}
                      reset={reset}
                      handleSubmit={handleSubmit}
                      categoryFieldConfig={formFields?.categories?.config}
                      endpointFilter={{
                        l1: {
                          // type: STORY_WISE_CATEGORY?.[watch('storyType')]?.value
                          type: watch('storyType')
                        }
                      }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.seo?.title}
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <Controller
                        name='primaryKeyword'
                        control={control}
                        rules={{ required: true }}
                        render={({ field: { value } }) => (
                          <RepublicTagsInput
                            name='primaryKeyword'
                            value={value}
                            onChange={keywords => {
                              setValue('primaryKeyword', keywords)
                            }}
                            error={Boolean(errors.primaryKeyword)}
                          />
                        )}
                      />
                      {errors.primaryKeyword && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>

                  {/* <Grid item xs={6}>
                    <FormControl fullWidth>
                      <Controller
                        name='secondaryKeyword'
                        control={control}
                        rules={{ required: false }}
                        render={({ field: { value, onChange } }) => (
                          <TagsInput
                            classNames={'rti--container'}
                            name='Keywords'
                            value={value}
                            beforeAddValidate={secondaryKeywords => {
                              if (getValues('primaryKeyword')?.includes(secondaryKeywords)) {
                                setSecondaryTextFound(true)
                              } else {
                                setSecondaryTextFound(false)
                              }

                              return !getValues('primaryKeyword')?.includes(secondaryKeywords)
                            }}
                            onChange={onChange}
                            placeHolder='Secondary Keyword (optional)'
                            error={Boolean(errors.secondaryKeyword)}
                          />
                        )}
                      />
                      {secondaryTextFound && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          Already added, please choose another keyword
                        </FormHelperText>
                      )}
                      {errors.secondaryKeyword && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid> */}

                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <Controller
                        name='slug'
                        control={control}
                        rules={{ required: true }}
                        render={({ field: { value } }) => (
                          <TextField
                            value={value}
                            label={formFieldsTranslation?.slug}
                            onChange={event => {
                              setValue('slug', event?.currentTarget?.value?.replace(/\s+\ /g, ' ').toLowerCase())
                            }}
                            inputProps={{ maxLength: 56 }}
                            error={Boolean(errors.slug)}
                            helperText={value?.length && value?.length <= 56 ? `${value?.length}/56` : ''}
                          />
                        )}
                      />
                      {errors.slug && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.indicativeHeadline?.title}
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <Controller
                        name='storyLine'
                        control={control}
                        rules={{
                          required: 'This field is required',
                          maxLength: {
                            value: 100,
                            message: 'Headline must be less than 100 characters'
                          }
                        }}
                        render={({ field: { value, onChange } }) => (
                          <TextField
                            value={value}
                            label={formFieldsTranslation?.indicativeHeadline}
                            inputProps={{ maxLength: 100 }}
                            onChange={event => {
                              setValue('slug', generateSlug(event?.target?.value))
                              onChange(event)
                            }}
                            error={Boolean(errors.storyLine)}
                            helperText={value?.length && value?.length <= 100 ? `${value?.length}/100` : ''}
                          />
                        )}
                      />
                      {errors.storyLine && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors?.storyLine?.message}</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.others?.title}
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <Controller
                        name='notes'
                        control={control}
                        rules={{ required: false }}
                        render={({ field: { value, onChange } }) => (
                          <TextField
                            value={value}
                            label={`${formFieldsTranslation?.notes} (optional)`}
                            rows={3}
                            multiline
                            onChange={onChange}
                            error={Boolean(errors.notes)}
                          />
                        )}
                      />
                      {errors.notes && (
                        <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* TODO commented the code as per the instruction */}
          {/* 
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.editor)}>{`Edited by`}</InputLabel>
                <Controller
                  name='editor'
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <Select value={value} label={`Edited by`} error={Boolean(errors.editor)} onChange={onChange}>
                      {userListResponse?.map(user => (
                        <MenuItem key={user._id} value={user._id}>{`${user.firstName} ${user.lastName}`}</MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors.editor && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors.reporter)}>{`Reported by`}</InputLabel>
                <Controller
                  name='reporter'
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <Select value={value} label={`Reported by`} error={Boolean(errors.reporter)} onChange={onChange}>
                      {userListResponse?.map(user => (
                        <MenuItem key={user._id} value={user._id}>{`${user.firstName} ${user.lastName}`}</MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors.reporter && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid> */}

          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={2}>
                    <Button fullWidth type='reset' variant='outlined' color='secondary' onClick={reset}>
                      {actionsTranslation?.reset}
                    </Button>
                  </Grid>
                  <Grid item xs={2}>
                    <Button fullWidth variant='contained' color='success' onClick={handleSubmit(onSubmit)}>
                      {actionsTranslation?.assign}
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </form>

      <RepublicSpinner open={loading} />
    </>
  )
}

export default AssignStory
