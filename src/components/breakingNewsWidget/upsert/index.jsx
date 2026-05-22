import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  FormControlLabel,
  Radio,
  RadioGroup,
  Switch,
  FormHelperText,
  Grid,
  Select,
  CardContent,
  Dialog,
  DialogTitle,
  IconButton,
  DialogContent,
  DialogActions,
  Stack
} from '@mui/material'
import { Controller } from 'react-hook-form'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import DatePicker from 'react-datepicker'
import { CustomInput, generateAspectRatioImageURL } from 'src/utils'
import { useUpsertBreakingNewsWidget } from './useUpsertBreakingNewsWidget'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import Icon from 'src/@core/components/icon'

import { BREAKING_NEWS_TYPE, IMAGE_ASPECT_RATIO } from 'src/utils/Constants'
import SelectCategory from 'src/components/common/selectCategory'
import { FORMFIELDS } from './Constants'
import PinStoryModal from 'src/components/pageManager/modals/pinStory/modal'
import CardWithImage from 'src/components/common/republicLayouts/CardWithImage'
import { STORY_ACTION } from 'src/components/writingStory/utils'

const UpsertBreakingNewsWidget = props => {
  const { mode, breakingNewsType } = props

  const {
    control,
    errors,
    handleSubmit,
    handleSaveBreakingNews,
    watch,
    reset,

    selectedFormField,
    setSelectedFormField,

    mediaModalType,
    setMediaModalType,

    handleMediaModalClose,

    pickedMedia,
    setPickedMedia,

    handleImageUpload,
    handleModalCloseAndResetFields,

    setCategories,

    updateFormFieldsByContentType,

    pinStoryModal,
    setPinStoryModal,

    filteredStories,
    clearPinnedStory,
    handlePinStoryUpload,

    newsTranslation
  } = useUpsertBreakingNewsWidget(props)

  return (
    <Dialog open={mode !== undefined} maxWidth='lg' fullWidth onClose={handleModalCloseAndResetFields}>
      <DialogTitle>
        <Stack direction={'row'} gap={5}>
          {newsTranslation?.[breakingNewsType?.translationKey]?.upsert?.[mode?.key]?.title}
          {(FORMFIELDS?.[selectedFormField]?.pinnedStoryId?.visibility ||
            breakingNewsType === BREAKING_NEWS_TYPE.BIG_BREAKING_NEWS) && (
              <>
                <Button
                  disabled={filteredStories.selected.length >= 1}
                  onClick={() => {
                    setPinStoryModal(true)
                  }}
                  variant='contained'
                >
                  Pin Story
                </Button>
                {filteredStories.selected.length >= 1 && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {'Maximum limit for story pinning reached'}
                  </FormHelperText>
                )}
              </>
            )}
        </Stack>

        <IconButton
          size='small'
          onClick={handleModalCloseAndResetFields}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form>
          <CardContent spacing={2}>
            <Grid container marginBottom={10}>
              <FormControl xs={6} fullWidth>
                <InputLabel>{newsTranslation?.formFields?.source}</InputLabel>
                <Controller
                  name={FORMFIELDS.contentType.name}
                  control={control}
                  rules={FORMFIELDS.contentType.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      value={value}
                      label={newsTranslation?.formFields?.source}
                      onChange={e => {
                        const selectedContentType = e.target.value
                        onChange(e)
                        setSelectedFormField(selectedContentType)
                        updateFormFieldsByContentType(selectedContentType)
                        clearPinnedStory()
                      }}
                    >
                      {Object.values(FORMFIELDS.contentType?.value)?.map((type, index) => (
                        <MenuItem key={index} value={type.value}>
                          {type.display}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>
            </Grid>

            <Grid container spacing={10}>
              {FORMFIELDS?.[selectedFormField]?.subTitle?.visibility && (
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={FORMFIELDS?.[selectedFormField]?.subTitle?.name}
                      control={control}
                      rules={FORMFIELDS?.[selectedFormField]?.subTitle?.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          label={newsTranslation?.formFields?.title}
                          inputProps={{ maxLength: 50 }}
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors?.[FORMFIELDS?.[selectedFormField]?.subTitle?.name])}
                        />
                      )}
                    />
                    {errors[FORMFIELDS?.[selectedFormField]?.subTitle?.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {FORMFIELDS?.[selectedFormField]?.url?.visibility && (
                <Grid item xs={6} sx={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={FORMFIELDS?.[selectedFormField]?.url?.name}
                      control={control}
                      rules={FORMFIELDS?.[selectedFormField]?.url?.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField label={newsTranslation?.formFields?.url} value={value} onChange={onChange} />
                      )}
                    />
                    {errors[FORMFIELDS?.[selectedFormField]?.url?.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}
              <Grid item xs={breakingNewsType === BREAKING_NEWS_TYPE.BIG_BREAKING_NEWS ? 6 : 6}>
                <FormControl fullWidth>
                  <Controller
                    name={FORMFIELDS?.[selectedFormField]?.validityDate?.name}
                    control={control}
                    rules={FORMFIELDS?.[selectedFormField]?.validityDate?.rules}
                    render={({ field: { value, onChange } }) => (
                      <DatePickerWrapper>
                        <DatePicker
                          minDate={new Date()}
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
                              label={newsTranslation?.formFields?.validity}
                            />
                          }
                        />
                      </DatePickerWrapper>
                    )}
                  />
                  {errors[FORMFIELDS?.[selectedFormField]?.validityDate?.name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* TODO Need to work */}
              {/* {false && breakingNewsType === BREAKING_NEWS_TYPE.BIG_BREAKING_NEWS && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel error={Boolean(errors.pinnedRelatedStory)}>
                      {newsTranslation?.formFields?.relatedStory}
                    </InputLabel>
                    <Controller
                      name='pinnedRelatedStory'
                      control={control}
                      rules={{ required: true }}
                      render={({ field: { value, onChange } }) => (
                        <Select
                          label={newsTranslation?.formFields?.relatedStory}
                          value={value}
                          error={Boolean(errors.pinnedRelatedStory)}
                          onChange={event => {
                            onChange(event)
                          }}
                        >
                          {storiesResponse?.data ? (
                            storiesResponse?.data?.map(story => (
                              <MenuItem key={story._id} value={story._id}>
                                {story.small_heading}
                              </MenuItem>
                            ))
                          ) : (
                            <MenuItem value=''>No story available</MenuItem>
                          )}
                        </Select>
                      )}
                    />
                    {errors.pinnedRelatedStory && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )} */}

              {FORMFIELDS.categories.visibility && (
                <Grid item xs={12}>
                  <SelectCategory
                    setSelectedCategories={setCategories}
                    watch={watch}
                    control={control}
                    errors={errors}
                    reset={reset}
                    handleSubmit={handleSubmit}
                    categoryFieldConfig={FORMFIELDS?.categories?.config}
                  />
                </Grid>
              )}

              {FORMFIELDS?.[selectedFormField]?.image.visibility && (
                <Grid item xs={4}>
                  <FormControl>
                    <Button
                      component='label'
                      color='primary'
                      variant='outlined'
                      onClick={() => {
                        setMediaModalType(MediaModalModeType.IMAGE)
                      }}
                    >
                      {newsTranslation?.action?.uploadThumbnailImage}
                    </Button>
                  </FormControl>
                </Grid>
              )}

              <Grid item xs={3}>
                <InputLabel error={Boolean(errors.icons)}>{newsTranslation?.formFields?.icon?.title}</InputLabel>
                <FormControl>
                  <Controller
                    name={FORMFIELDS.icons.name}
                    control={control}
                    rules={FORMFIELDS.icons.rules}
                    render={({ field: { value, onChange } }) => (
                      <RadioGroup
                        row
                        value={value}
                        onChange={event => {
                          onChange(event)
                        }}
                      >
                        <FormControlLabel
                          value='read'
                          control={<Radio />}
                          label={newsTranslation?.formFields?.icon?.read}
                        />
                        <FormControlLabel
                          value='watch'
                          control={<Radio />}
                          label={newsTranslation?.formFields?.icon?.watch}
                        />
                      </RadioGroup>
                    )}
                  />
                  {errors.icons && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
                </FormControl>
              </Grid>

              {FORMFIELDS?.[selectedFormField]?.isActive.visibility && (
                <Grid item xs={3}>
                  <InputLabel error={Boolean(errors[FORMFIELDS?.[selectedFormField]?.isActive.nmae])}>
                    {newsTranslation?.formFields?.status}
                  </InputLabel>
                  <FormControl>
                    <Controller
                      name={FORMFIELDS?.[selectedFormField]?.isActive.name}
                      control={control}
                      rules={FORMFIELDS?.[selectedFormField]?.isActive.rules}
                      render={({ field: { value, onChange } }) => (
                        <Switch
                          checked={value}
                          onChange={event => {
                            onChange(event)
                          }}
                        />
                      )}
                    />
                    {errors[FORMFIELDS?.[selectedFormField]?.isActive.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}
              {(FORMFIELDS?.[selectedFormField]?.pinnedStoryId?.visibility ||
                breakingNewsType === BREAKING_NEWS_TYPE.BIG_BREAKING_NEWS) && (
                  <Grid item={12}>
                    <Grid container>
                      {filteredStories?.selected?.map((eachItem, index) => (
                        <Grid key={index} item xs={12}>
                          <CardWithImage
                            key={eachItem?._id || index}
                            onCloseHandler={clearPinnedStory}
                            title={eachItem?.mid_heading || eachItem?.small_heading || eachItem?.long_heading || eachItem?.story_line || 'No headline assigned'}
                            imgSrc={generateAspectRatioImageURL(eachItem?.images, IMAGE_ASPECT_RATIO['1_1'].key)}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                )}

              {pickedMedia?.image?.url && (
                <Grid item xs={2}>
                  <img src={pickedMedia.image.url} alt='Thumbnail Preview' style={{ width: '100%', height: 'auto' }} />
                </Grid>
              )}
            </Grid>

            <MediaModal
              mode={mediaModalType}
              handleClose={handleMediaModalClose}
              handleUpload={handleImageUpload}
              pickedMedia={pickedMedia}
              setPickedMedia={setPickedMedia}
            />
          </CardContent>
        </form>
      </DialogContent>
      <DialogActions>
        <Grid container>
          <Grid item xs={2}>
            <Button fullWidth variant='contained' color='primary' onClick={handleSubmit(handleSaveBreakingNews)}>
              {mode?.display}
            </Button>
          </Grid>
        </Grid>
      </DialogActions>

      <PinStoryModal
        open={pinStoryModal}
        handlePinStoryModalClose={() => {
          setPinStoryModal(false)
        }}
        handlePinStoriesModalUpload={handlePinStoryUpload}
        filteredStories={filteredStories}
        storyType={'ALL'}
        maxSelectableRows={1}
        action={STORY_ACTION.LIVE_STORIES.secoundaryValue}
      />
    </Dialog>
  )
}

export default UpsertBreakingNewsWidget
