
// ** MUI Imports
import {
  Autocomplete,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  InputAdornment,
  List,
  ListItem,
  ListItemAvatar,
  ListItemIcon,
  ListItemText,
  Radio,
  RadioGroup,
  Skeleton,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material'

// ** Third Party Imports
import { useRef } from 'react'
import DatePicker from 'react-datepicker'
import { Controller } from 'react-hook-form'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'

import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

import { RepublicSnackBar } from 'src/components/common/RepublicSnackBar'
import SelectCategory from 'src/components/common/selectCategory'
import {
  CustomInput,
  deactivatedLabel,
  filterDescription,
  generateAspectRatioImageURL,
  generateSlug,
  getFullImageUrl,
  getOptionalOrMandatoryLabel,
  getTextFromHtml,
  getWordAndCharaterCount,
  isNonEmptyArray,
  isNonEmptyObject
} from 'src/utils'
import {
  IMAGE_ASPECT_RATIO,
  NEWS_TYPE,
  REPUBLIC_LOGO_PATH,
  SAVE_MODE,
  STORY_CONTENT_TYPE,
  STORY_TYPE,
  USER_ROLE
} from 'src/utils/Constants'
import { ADD_STORY_TYPE, CardStyle, STORY_ACTION, STORY_STATUS, popperModifers, storyAssignActions, storyNotesTextStyle, storyTitleStyle } from '../utils'
import useWriteStory from './useWriteStory'

// ** Icon Imports
import { DataGrid } from '@mui/x-data-grid'
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd'
import Icon from 'src/@core/components/icon'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'
import DraggableTagList from 'src/components/common/DraggableTagList/DraggableTagList'
import { RepublicDialog } from 'src/components/common/republicDialog'
import BannerImageCard from 'src/components/common/republicLayouts/bannerImageCard'
import CardWithImage from 'src/components/common/republicLayouts/CardWithImage'
import RepublicTagsInput from 'src/components/common/republicTagsInput'
import SelectCity from 'src/components/common/selectCity'
import SelectUser from 'src/components/common/selecteUser'
import SelectState from 'src/components/common/selectState'
import RepublicSpinner from 'src/components/common/spinner'
import SeoFooter, { SEO_FOOTER_TYPES } from 'src/components/pageManager/layouts/SeoFooter'
import PinStoryModal from 'src/components/pageManager/modals/pinStory/modal'
import { MODULE } from 'src/translations/constants'
import {
  CURRENT_DATETIME,
  DATETIME_FORMAT,
  EOD_DATETIME,
  SHOW_TIME_INTERVAL,
  TIME_FORMAT,
  getMinDatetime
} from 'src/utils/Date'
import SeoChecker from '../components/seoChecker'
import { MediaModal, MediaModalModeType } from '../media/mediaModal'
import { MUST_WATCH_TYPE } from '../utils/Constants'
import AISummaryModal from './aiSummaryModal'
import UpsertAISummaryModal from './aiSummaryModal/upsertAISummaryModal'
import { GenerateStoryModal } from './generateStory'
import UpsertDescriptionModal from './upsertDescriptionModal'
import UpsertExtraTagsModal from './upsertExtraTagsModal'
import UpsertInshortModal from './upsertInshortModal'
import UpsertMediaItemsModal from './upsertMediaItemsModal'
import UpsertQuestionnaireFaqModal from './upsertQuestionnaireFaqModal'

const StoryWrite = props => {
  // ** Props
  const { saveMode, writePageFormDetails, setWritePageFormDetails } = props
  const gallerySliderRef = useRef(null)

  const galleryDragStateRef = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0
  })
  const draggedGalleryImageIndexRef = useRef(null)

  const startGalleryDrag = clientX => {
    if (!gallerySliderRef.current) return

    galleryDragStateRef.current = {
      isDragging: true,
      startX: clientX,
      scrollLeft: gallerySliderRef.current.scrollLeft
    }
  }

  const moveGalleryDrag = clientX => {
    if (!gallerySliderRef.current || !galleryDragStateRef.current.isDragging) return

    const distance = clientX - galleryDragStateRef.current.startX
    gallerySliderRef.current.scrollLeft = galleryDragStateRef.current.scrollLeft - distance
  }

  const endGalleryDrag = () => {
    galleryDragStateRef.current.isDragging = false
  }

  const {
    loading,
    setLoading,

    control,
    errors,
    handleSubmit,
    reset,
    watch,
    setValue,

    roleBasedStoryConfig,
    userId,

    nextPage,
    saveAsDraft,
    quickPublishStoryDetails,
    generateStoryByAI,

    pickedStories,
    onAddStoryModalClose,
    pickedStoriesModalHandler,
    removeFromLinkedStories,

    selectedStateAndCity,
    setSelectedStateAndCity,

    setCategories,
    setCategoryObject,
    categoryObject,

    setLevelCategories,

    addStoryType,
    setAddStoryType,

    userListResponse,

    setEditorDescription,

    stickers,
    tags,
    prefixes,
    disclaimers,
    polls,
    personalities,

    errorMsg,
    handleCloseErrorMsg,

    // Config info relateted to story writing page form
    writingPageConfig,

    // Description Modal
    mode,
    setMode,

    setSelectedStoryType,

    descriptionDetails,
    setDescriptionDetails,

    onDescripitionModalOpen,
    onDescripitionModalClose,

    descriptionType,

    onDescriptionDetailsDelete,
    onDescriptionDetailsEdit,
    onDescriptionDetailUpdate,

    selectedDescriptionDetails,

    onExtraTagsModalOpen,
    extraTagsModalVisibility,
    onExtraTagsModalClose,
    extraTags,
    setExtraTags,
    selectedExtraTag,
    onExtraTagEdit,
    onExtraTagDelete,
    onExtraTagsDragEnd,

    mediaItemsModalVisibility,

    mediaItems,
    setMediaItems,
    selectedMediaItem,

    onMediaItemsModalOpen,
    onMediaItemEdit,
    onMediaItemDelete,
    onMediaItemsModalClose,
    imageGalleryModalType,
    pickedGalleryMedia,
    setPickedGalleryMedia,
    storyGalleries,
    onImageGalleryModalOpen,
    onImageGalleryModalClose,
    onImageGalleryUpload,
    removeFromImageGallery,
    reorderImageGallery,

    assignStoryModalVisibility,
    setAssignStoryModalVisibility,
    selectedAssigneeInfo,
    setSelectedAssigneeInfo,
    performAssignStory,

    assignAction,
    setAssignAction,

    action,
    setAction,

    playlistResponse,

    newsType,
    setNewsType,

    locked,
    hasAtleastOneAccess,

    onDragEnd,
    classes,

    calculateKeywordDensities,

    keywordDensities,
    setKeywordDensities,

    storyWritingTranslation,
    commonEntitiesTranslation,

    aiGeneratedStoryResponse,
    setAIGeneratedStoryResponse,

    checkFormChanges,

    resetLocallyStoredFormDetails,

    localFormValues,

    seoCheckerMode,
    setSeoCheckerMode,
    seoCheckerModeType,
    setSeoCheckerModeType,

    getRelatedKeywords,

    keywordSuggestions,
    setKeywordSuggestions,

    rows,
    columns,

    keywordLoading,
    statusCodeList,

    inshortModalVisibility,
    setInshortModalVisibility,

    inshortDetails,
    setInshortDetails,

    selectedInshort,

    onInshortDetailDelete,
    onInshortDetailEdit,
    onInshortModalClose,
    onDragEndInshortList,

    questionnaireFaqModalVisibility,
    setQuestionnaireFaqModalVisibility,

    questionnaireFaqDetails,
    setQuestionnaireFaqDetails,

    selectedQuestionnaireFaq,

    onQuestionnaireFaqDelete,
    onQuestionnaireFaqEdit,
    onQuestionnaireFaqModalClose,
    onDragEndQuestionnaireFaqList,

    openPinStoryModal,
    setOpenPinStoryModal,

    onMustWatchVideoModalClose,
    onMustWatchVideoModalUpload,

    mustWatchVideoType,
    setMustWatchVideoType,
    mustWatchVideoDetails,
    removeMustWatchVideo,

    domains,

    aiSummaryModalVisibility,
    setAiSummaryModalVisibility,
    aiSummaryDetails,
    setAiSummaryDetails,
    selectedAiSummary,

    onAiSummaryDetailDelete,
    onAiSummaryDetailEdit,
    onAiSummaryModalClose,
    onDragEndAiSummaryList,

    performGenerateAiSummary,

    aiSummaryModal,
    setAiSummaryModal,

    updatePublishedOrUpdatedDatetime,
    getValues,

    showBackDate,
    setShowBackDate,
    confirmBackDate,
    setConfirmBackDate

  } = useWriteStory(props)


  const categorySlug = categoryObject?.l1?.completeSlug ?? writePageFormDetails?.completeSlug?.split("/")?.[0];

  const sectionTranslation = storyWritingTranslation?.section
  const formFieldsTranslation = storyWritingTranslation?.formFields
  const actionsTranslation = storyWritingTranslation?.[MODULE.creation]?.action

  const formFieldChanged = checkFormChanges()

  return (
    <>
      <form noValidate>
        <Grid container spacing={5}>
          {(writePageFormDetails?.story_line || writePageFormDetails?.assigned_comment) && (
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardContent>
                  <Typography style={storyTitleStyle}>{writePageFormDetails?.story_line ?? ''}</Typography>
                  <Typography style={storyNotesTextStyle} variant='subtitle1'>
                    {writePageFormDetails?.assigned_comment ? `Note: ${writePageFormDetails?.assigned_comment}` : ''}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          )}

          {writingPageConfig?.campaign?.visibility && (
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardHeader
                  title={
                    <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                      {sectionTranslation?.campaign?.unibit?.title}
                    </Typography>
                  }
                />
                <CardContent>
                  <Grid container spacing={5}>
                    {writingPageConfig?.campaign?.expiry?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.campaign?.expiry?.name}
                            control={control}
                            rules={writingPageConfig?.campaign?.expiry?.rules(watch(writingPageConfig?.campaign?.isExternal?.name))}
                            render={({ field: { value, onChange } }) => (
                              <DatePickerWrapper>
                                <DatePicker
                                  disabled={!watch(writingPageConfig?.campaign?.isExternal?.name)}
                                  portalId='root'
                                  showTimeSelect
                                  timeFormat={TIME_FORMAT}
                                  timeIntervals={1}
                                  selected={value}
                                  minDate={CURRENT_DATETIME}
                                  minTime={getMinDatetime(value)}
                                  maxTime={EOD_DATETIME}
                                  dateFormat={DATETIME_FORMAT}
                                  popperPlacement='top-end'
                                  popperModifiers={popperModifers}
                                  onChange={date => {
                                    onChange(date)
                                  }}
                                  customInput={
                                    <CustomInput
                                      label={formFieldsTranslation?.expiry}
                                      error={Boolean(errors?.[writingPageConfig?.campaign?.expiry?.name])}
                                    />
                                  }
                                />
                              </DatePickerWrapper>
                            )}
                          />
                          {errors?.[writingPageConfig?.campaign?.expiry?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors?.[writingPageConfig?.campaign?.expiry?.name]?.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}
                    {writingPageConfig?.campaign?.isExternal?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.campaign?.isExternal?.name}
                            control={control}
                            rules={writingPageConfig?.campaign?.isExternal?.rules}
                            render={({ field: { value, onChange } }) => (
                              <FormControlLabel
                                control={<Checkbox checked={value} onChange={(event) => {
                                  onChange(event)

                                  const getExpiryDateTime = () => {
                                    if (event?.target.checked) {
                                      if (localFormValues?.expiry || writePageFormDetails?.expiry) {
                                        return new Date(localFormValues?.expiry || writePageFormDetails?.expiry)
                                      }

                                      return CURRENT_DATETIME
                                    } else {

                                      return null
                                    }
                                  }

                                  reset(formValues => ({
                                    ...formValues,
                                    [writingPageConfig?.campaign?.expiry?.name]: getExpiryDateTime(),
                                    [writingPageConfig?.campaign?.externalURL?.name]: ''
                                  }))
                                }} />}
                                label={formFieldsTranslation?.isExternal(value)}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.campaign?.isExternal?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.campaign?.isExternal?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}
                    {writingPageConfig?.campaign?.externalURL?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.campaign?.externalURL?.name}
                            control={control}
                            rules={writingPageConfig?.campaign?.externalURL?.rules(
                              watch(writingPageConfig?.campaign?.isExternal.name)
                            )}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                disabled={!watch(writingPageConfig?.campaign?.isExternal?.name)}
                                label={formFieldsTranslation?.externalURL}
                                value={value}
                                onChange={onChange}
                                error={Boolean(errors[writingPageConfig?.campaign?.externalURL?.name])}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.campaign?.externalURL?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.campaign?.externalURL?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}
                    {writingPageConfig?.sponsored?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.sponsored?.name}
                            control={control}
                            rules={writingPageConfig?.sponsored?.rules}
                            render={({ field: { value, onChange } }) => (
                              <FormControlLabel
                                control={<Checkbox checked={value} onChange={(event) => {
                                  onChange(event)
                                }} />}
                                label={formFieldsTranslation?.sponsored(value)}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.sponsored?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.sponsored?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Story type / Category */}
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
                  {writingPageConfig?.storyType?.visibility && (
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <InputLabel error={Boolean(errors.storyType)}>{formFieldsTranslation?.storyType}</InputLabel>
                        <Controller
                          name='storyType'
                          control={control}
                          rules={writingPageConfig?.storyType?.rules}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              value={value}
                              label={formFieldsTranslation?.storyType}
                              disabled={
                                Object.values(STORY_TYPE).find(story => story.value === value)?.disabled ||
                                writingPageConfig?.storyType?.disabled
                              }
                              onChange={event => {
                                onChange(event)
                                setSelectedStoryType(event?.target?.value)
                                reset(formValues => ({
                                  ...formValues,
                                  categoryL1: null,
                                  categoryL2: null,
                                  categoryL3: null,
                                  categoryL4: null
                                }))
                                setNewsType(NEWS_TYPE.GENERAL)
                                setValue("newsType", NEWS_TYPE.GENERAL)
                              }}
                              error={Boolean(errors.storyType)}
                            >
                              {isNonEmptyArray(Object.values(STORY_TYPE)) ? (
                                Object.values(STORY_TYPE)?.map((eachStory, index) => {
                                  return (
                                    <MenuItem
                                      disabled={!roleBasedStoryConfig?.allowedStoryType?.includes(eachStory)}
                                      key={index}
                                      value={eachStory.value}
                                    >
                                      {eachStory.display}
                                    </MenuItem>
                                  )
                                })
                              ) : (
                                <MenuItem disabled value={null}>{`No Data Found`}</MenuItem>
                              )}
                            </Select>
                          )}
                        />
                        {errors.storyType && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {/* While editing a story by editor or writer this field should not get displayed */}
                  {writingPageConfig?.newsType?.visibility && (
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <InputLabel error={Boolean(errors.newsType)}>{formFieldsTranslation?.newsType}</InputLabel>
                        <Controller
                          name='newsType'
                          control={control}
                          rules={writingPageConfig?.newsType?.rules}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              value={value}
                              disabled={(writePageFormDetails?.status === STORY_STATUS.PUBLISH) && (!writePageFormDetails?.redirect_url)}
                              label={formFieldsTranslation?.newsType}
                              error={Boolean(errors.newsType)}
                              onChange={event => {
                                onChange(event)
                                setNewsType(NEWS_TYPE?.[event.target.value])

                                if (NEWS_TYPE?.[event.target.value].value === NEWS_TYPE.BREAKING.value) {
                                  setValue('keywords', [...watch('keywords'), 'Breaking News'])

                                } else if (NEWS_TYPE?.[event.target.value].value === NEWS_TYPE.GENERAL.value) {
                                  const updatedKeywords = watch('keywords')?.filter(eachKeyword => eachKeyword != 'Breaking News')?.map(keyword => keyword)
                                  setValue('keywords', updatedKeywords)
                                }
                              }}
                            >
                              {isNonEmptyArray(Object.values(NEWS_TYPE)) ? (
                                Object.values(NEWS_TYPE).map((eachNews, index) => (
                                  <MenuItem key={index} value={eachNews.value}>
                                    {eachNews.display(commonEntitiesTranslation)}
                                  </MenuItem>
                                ))
                              ) : (
                                <MenuItem disabled value={null}>{`No Data Found`}</MenuItem>
                              )}
                            </Select>
                          )}
                        />
                        {errors.newsType && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.categories?.visibility && (
                    <Grid item xs={12}>
                      <SelectCategory
                        setLoading={setLoading}
                        setCategoryObject={setCategoryObject}
                        setSelectedCategories={setCategories}
                        setLevelCategories={setLevelCategories}
                        watch={watch}
                        control={control}
                        errors={errors}
                        reset={reset}
                        handleSubmit={handleSubmit}
                        categoryFieldConfig={writingPageConfig?.categories?.config}
                        endpointFilter={{
                          l1: {
                            // type: STORY_WISE_CATEGORY?.[watch('storyType')]?.value
                            type: watch('storyType')
                          }
                        }}
                      />
                    </Grid>
                  )}

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={showBackDate}
                          onChange={event => {
                            if (event.target.checked) {
                              setConfirmBackDate(true)
                            } else {
                              setShowBackDate(false)
                            }
                          }}
                        />
                      }
                      label="Back Date publish"
                    />
                  </Grid>

                  {writingPageConfig?.author?.visibility && (
                    <Grid item xs={6}>
                      <SelectUser
                        userList={userListResponse}
                        name={writingPageConfig?.author?.name}
                        control={control}
                        disabled={(localFormValues?.storyType || writePageFormDetails?.story_type) === STORY_TYPE.AGENCY.value}
                        errors={errors}
                        label={getOptionalOrMandatoryLabel(
                          formFieldsTranslation?.author,
                          !writingPageConfig?.author?.rules(action)?.required
                        )}
                        rules={writingPageConfig?.author?.rules(action)}
                        roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
                      />
                    </Grid>
                  )}

                  {writingPageConfig?.poll?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.poll?.name}
                          control={control}
                          rules={writingPageConfig?.poll?.rules}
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
                                  error={Boolean(errors[writingPageConfig?.poll?.name])}
                                  label={getOptionalOrMandatoryLabel(
                                    formFieldsTranslation?.poll,
                                    !writingPageConfig?.poll?.rules?.required
                                  )}
                                />
                              )}
                              onChange={(_, pollId) => onChange(pollId)}
                            />
                          )}
                        />
                        {errors[writingPageConfig?.poll?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors[writingPageConfig?.poll?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.type?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.type?.name}
                          control={control}
                          rules={writingPageConfig?.type?.rules}
                          render={({ field: { value, onChange } }) => (
                            <Autocomplete
                              fullWidth
                              value={value || null}
                              options={
                                Object.values(writingPageConfig?.type?.options)?.map(eachOption => eachOption?.value) ??
                                []
                              }
                              getOptionLabel={typeValue =>
                                Object.values(writingPageConfig?.type?.options)?.find(
                                  eachOption => eachOption.value === typeValue
                                )?.display ?? ''
                              }
                              renderOption={(props, typeValue) => {
                                const selectedType = Object.values(writingPageConfig?.type?.options)?.find(
                                  eachOption => eachOption.value === typeValue
                                )

                                return (
                                  <li {...props} key={selectedType?.value}>
                                    {selectedType?.display}
                                  </li>
                                )
                              }}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  error={Boolean(errors[writingPageConfig?.type?.name])}
                                  label={getOptionalOrMandatoryLabel(
                                    formFieldsTranslation?.type,
                                    !writingPageConfig?.type?.rules?.required
                                  )}
                                />
                              )}
                              onChange={(_, type) => onChange(type)}
                            />
                          )}
                        />
                        {errors[writingPageConfig?.type?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors[writingPageConfig?.type?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.hashTag?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.hashTag?.name}
                          control={control}
                          rules={writingPageConfig?.hashTag?.rules}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              label={formFieldsTranslation?.hashTag}
                              value={value}
                              onChange={onChange}
                              error={Boolean(errors[writingPageConfig?.hashTag?.name])}
                            />
                          )}
                        />
                        {errors[writingPageConfig?.hashTag?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors[writingPageConfig?.hashTag?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.editor?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <SelectUser
                        userList={userListResponse}
                        name='editor'
                        control={control}
                        errors={errors}
                        rules={writingPageConfig?.editor?.rules}
                        label={getOptionalOrMandatoryLabel(
                          formFieldsTranslation?.editedBy,
                          !writingPageConfig?.editor?.rules.required
                        )}
                        roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
                      />
                    </Grid>
                  )}

                  {writingPageConfig?.reporter?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <SelectUser
                        userList={userListResponse}
                        name='reporter'
                        control={control}
                        errors={errors}
                        rules={writingPageConfig?.reporter?.rules}
                        label={getOptionalOrMandatoryLabel(
                          formFieldsTranslation?.reportedBy,
                          !writingPageConfig?.reporter?.rules.required
                        )}
                        roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
                      />
                    </Grid>
                  )}

                  {writingPageConfig?.contentType?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <InputLabel error={Boolean(errors.contentType)}>
                          {getOptionalOrMandatoryLabel(
                            formFieldsTranslation?.contentType,
                            !writingPageConfig?.contentType?.rules.required
                          )}
                        </InputLabel>
                        <Controller
                          name='contentType'
                          control={control}
                          rules={{ required: true }}
                          render={({ field: { value, onChange } }) => {
                            return (
                              <Select
                                value={value}
                                disabled={writingPageConfig?.contentType?.disabled}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.contentType,
                                  !writingPageConfig?.contentType?.rules.required
                                )}
                                onChange={event => {
                                  onChange(event)
                                }}
                                error={Boolean(errors.contentType)}
                              >
                                {isNonEmptyArray(Object.values(STORY_CONTENT_TYPE)) ? (
                                  Object.values(STORY_CONTENT_TYPE)?.map(eachItem => {
                                    return (
                                      <MenuItem key={eachItem.key} value={eachItem.value}>
                                        {eachItem.display}
                                      </MenuItem>
                                    )
                                  })
                                ) : (
                                  <MenuItem disabled value={null}>{`No Data Found`}</MenuItem>
                                )}
                              </Select>
                            )
                          }}
                        />
                        {errors.contentType && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {showBackDate && writingPageConfig?.publishDateTime?.visibility && (
                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth>
                        <Controller
                          name={'publishDateTime'}
                          control={control}
                          rules={writingPageConfig?.publishDateTime?.rules}
                          render={({ field: { value, onChange } }) => (
                            <DatePickerWrapper>
                              <DatePicker
                                portalId='root'
                                showTimeSelect
                                timeFormat={TIME_FORMAT}
                                timeIntervals={1}
                                selected={value ? new Date(value) : null}
                                maxDate={CURRENT_DATETIME}
                                dateFormat={DATETIME_FORMAT}
                                popperPlacement='top-end'
                                popperModifiers={popperModifers}
                                onChange={date => {
                                  onChange(date)
                                }}
                                customInput={
                                  <CustomInput
                                    label={'Published At'}
                                    error={Boolean(errors?.publishDateTime)}
                                  />
                                }
                              />
                            </DatePickerWrapper>
                          )}
                        />
                        {errors?.publishDateTime && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.publishDateTime?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}
                  {showBackDate && writingPageConfig?.publishDateTime?.visibility && (
                    <Grid item xs={12} sm={2}>
                      <Button variant='outlined' onClick={() => updatePublishedOrUpdatedDatetime({
                        publish_at: getValues('publishDateTime'),isBackDate:true
                      })}>
                        Update PublishedAt
                      </Button>
                    </Grid>
                  )}

                  {showBackDate && writingPageConfig?.updatedDateTime?.visibility && (
                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth>
                        <Controller
                          name={'updatedDateTime'}
                          control={control}
                          rules={writingPageConfig?.updatedDateTime?.rules}
                          render={({ field: { value, onChange } }) => (
                            <DatePickerWrapper>
                              <DatePicker
                                portalId='root'
                                showTimeSelect
                                timeFormat={TIME_FORMAT}
                                timeIntervals={1}
                                selected={value ? new Date(value) : null}
                                maxDate={CURRENT_DATETIME}
                                dateFormat={DATETIME_FORMAT}
                                popperPlacement='top-end'
                                popperModifiers={popperModifers}
                                onChange={date => {
                                  onChange(date)
                                }}
                                customInput={
                                  <CustomInput
                                    label={'Updated At'}
                                    error={Boolean(errors?.updatedDateTime)}
                                  />
                                }
                              />
                            </DatePickerWrapper>
                          )}
                        />
                        {errors?.updatedDateTime && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.updatedDateTime?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}
                  {showBackDate && writingPageConfig?.updatedDateTime?.visibility && (
                    <Grid item xs={12} sm={2}>
                      <Button variant='outlined' onClick={() => updatePublishedOrUpdatedDatetime({
                        updatedAt: getValues('updatedDateTime'),isBackDate:true
                      })}>
                        Update UpdatedAt
                      </Button>
                    </Grid>
                  )}

                  {writingPageConfig?.personality?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.personality?.name}
                          control={control}
                          rules={writingPageConfig?.personality?.rules}
                          render={({ field: { value, onChange } }) => (
                            <Autocomplete
                              multiple
                              fullWidth
                              disableCloseOnSelect
                              value={value || []}
                              options={personalities?.data?.map(eachOption => eachOption?._id) ?? []}
                              getOptionDisabled={personalityId =>
                                personalities?.data?.findIndex(
                                  eachItem => eachItem?._id === personalityId && eachItem?.isActive
                                ) === -1
                              }
                              getOptionLabel={personalityId =>
                                personalities?.data?.find(eachItem => eachItem?._id === personalityId)?.name ?? ''
                              }
                              renderOption={(props, personalityId) => {
                                const selectedPersonality = personalities?.data?.find(
                                  eachItem => eachItem?._id === personalityId
                                )

                                return (
                                  <li {...props} key={selectedPersonality?._id}>
                                    {deactivatedLabel(selectedPersonality?.name, selectedPersonality?.isActive)}
                                  </li>
                                )
                              }}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  error={Boolean(errors[writingPageConfig?.personality?.name])}
                                  label={getOptionalOrMandatoryLabel(
                                    formFieldsTranslation?.personality,
                                    !writingPageConfig?.personality?.rules?.required
                                  )}
                                />
                              )}
                              onChange={(_, personality) => onChange(personality)}
                            />
                          )}
                        />
                        {errors[writingPageConfig?.personality?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors[writingPageConfig?.personality?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.participants?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <SelectUser
                        userList={userListResponse}
                        name={writingPageConfig?.participants?.name}
                        control={control}
                        errors={errors}
                        rules={writingPageConfig?.participants?.rules}
                        label={getOptionalOrMandatoryLabel(
                          formFieldsTranslation?.participants,
                          !writingPageConfig?.participants?.rules?.required
                        )}
                        roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
                      />
                    </Grid>
                  )}

                  {writingPageConfig?.opinionQuote?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.opinionQuote?.name}
                          control={control}
                          rules={writingPageConfig?.opinionQuote?.rules}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              label={getOptionalOrMandatoryLabel(
                                formFieldsTranslation?.opinionQuote,
                                !writingPageConfig?.opinionQuote?.rules?.required
                              )}
                              value={value}
                              onChange={onChange}
                              error={Boolean(errors[writingPageConfig?.opinionQuote?.name])}
                            />
                          )}
                        />
                        {errors[writingPageConfig?.opinionQuote?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors[writingPageConfig?.opinionQuote?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.showTime?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.showTime?.name}
                          control={control}
                          rules={writingPageConfig?.showTime?.rules}
                          render={({ field: { value, onChange } }) => (
                            <DatePickerWrapper>
                              <DatePicker
                                portalId='root'
                                showTimeSelectOnly
                                showTimeSelect
                                isClearable
                                selected={value}
                                timeIntervals={SHOW_TIME_INTERVAL}
                                minTime={writingPageConfig?.showTime?.minTime}
                                maxTime={writingPageConfig?.showTime?.maxTime}
                                dateFormat={TIME_FORMAT}
                                popperPlacement='top-end'
                                popperModifiers={popperModifers}
                                onChange={date => {
                                  onChange(date)
                                }}
                                customInput={
                                  <CustomInput
                                    label={getOptionalOrMandatoryLabel(
                                      formFieldsTranslation?.showTime,
                                      !writingPageConfig?.showTime?.rules?.required
                                    )}
                                    error={Boolean(errors[writingPageConfig?.showTime?.name])}
                                  />
                                }
                              />
                            </DatePickerWrapper>
                          )}
                        />
                        {errors[writingPageConfig?.showTime?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors[writingPageConfig?.showTime?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.showVideoDetailsPageOnTv?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name={writingPageConfig?.showVideoDetailsPageOnTv?.name}
                          control={control}
                          rules={writingPageConfig?.showVideoDetailsPageOnTv?.rules}
                          render={({ field: { value, onChange } }) => (
                            <FormControlLabel
                              control={<Checkbox checked={value}
                                onChange={(event) => {
                                  onChange(event)
                                }} />}
                              label={writingPageConfig?.showVideoDetailsPageOnTv?.label}
                            />
                          )}
                        />
                        {errors?.[writingPageConfig?.showVideoDetailsPageOnTv?.name] && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors?.[writingPageConfig?.showVideoDetailsPageOnTv?.name]?.message}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Long Headlines / Summary */}
          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.headline?.title}
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  {writingPageConfig?.shortHeadline?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='shortHeadline'
                          control={control}
                          rules={writingPageConfig?.shortHeadline?.rules(action)}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.shortHeadline?.rules(action)

                            return (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.shortHeadline,
                                  !rules.required
                                )}
                                onChange={onChange}
                                inputProps={{ maxLength: rules?.maxLength?.value }}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.shortHeadline)}
                              />
                            )
                          }}
                        />
                        {errors.shortHeadline && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.shortHeadline?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.midHeadline?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='midHeadline'
                          control={control}
                          rules={writingPageConfig?.midHeadline?.rules(action, watch('keywords'))}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.midHeadline?.rules(action)

                            return (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(formFieldsTranslation?.midHeadline, !rules.required)}
                                onChange={event => {
                                  onChange(event)
                                }}
                                inputProps={{ maxLength: rules?.maxLength?.value }}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.midHeadline)}
                              />
                            )
                          }}
                        />
                        {errors.midHeadline && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.midHeadline?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.longHeadline?.visibility && (
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='longHeadline'
                          control={control}
                          rules={writingPageConfig?.longHeadline?.rules(action, watch('keywords'))}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.longHeadline?.rules(action)

                            return (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.longHeadline,
                                  !rules.required
                                )}
                                onChange={event => {
                                  const updateMetaForStoryTypes = [
                                    // STORY_TYPE.VIDEO.value,
                                    // STORY_TYPE.DEBATE.value,
                                    // STORY_TYPE.SHOW.value
                                  ]
                                  onChange(event)
                                  if (updateMetaForStoryTypes.includes(watch('storyType'))) {
                                    setValue('metaDescription', event.target.value)
                                  }
                                  setValue('metaTitle', event?.target?.value)
                                }}
                                inputProps={{ maxLength: rules?.maxLength?.value }}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.longHeadline)}
                              />
                            )
                          }}
                        />
                        {errors.longHeadline && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.longHeadline?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.slug?.visibility && (
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='slug'
                          control={control}
                          rules={writingPageConfig?.slug?.rules(action)}
                          render={({ field: { value } }) => (
                            <TextField
                              value={value}
                              disabled={writingPageConfig?.slug?.disabled}
                              label={getOptionalOrMandatoryLabel(
                                formFieldsTranslation?.slug,
                                !writingPageConfig?.slug?.rules(action)?.required
                              )}
                              slotProps={{
                                input: {
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      {watch('storyType') === STORY_TYPE.LIVE_BLOG.value ? 'agency/' : ''}
                                    </InputAdornment>
                                  ),
                                },
                              }}
                              onChange={event => {
                                setValue('slug', event?.currentTarget?.value?.replace(/\s+\ /g, ' ').toLowerCase())
                              }}
                              error={Boolean(errors.slug)}
                            />
                          )}
                        />
                        {errors.slug && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.slug.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.generateSlug?.visibility && (
                    <Grid item xs={12} sm={2} style={{ alignSelf: 'center' }}>
                      <Button
                        disabled={writingPageConfig?.slug?.disabled || !watch('longHeadline')}
                        variant='contained'
                        onClick={() => {
                          if (!writingPageConfig?.slug?.disabled) {
                            setValue('slug', generateSlug(watch('longHeadline'), watch('storyType'), null, writePageFormDetails?.slug_id))
                          }
                        }}>
                        {actionsTranslation.generateSlug(watch('slug'))}
                      </Button>
                    </Grid>
                  )}

                  {writingPageConfig?.summary?.visibility && (
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='summary'
                          control={control}
                          rules={writingPageConfig?.summary?.rules(action)}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.summary?.rules(action)

                            return (
                              <TextField
                                rows={3}
                                multiline
                                value={value}
                                label={getOptionalOrMandatoryLabel(formFieldsTranslation?.summary, !rules?.required)}
                                onChange={event => {
                                  onChange(event)

                                  if (newsType.value === NEWS_TYPE.BREAKING.value) {
                                    setValue('metaDescription', event.target.value)
                                  }
                                }}
                                inputProps={{ maxLength: rules?.maxLength?.value }}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.summary)}
                              />
                            )
                          }}
                        />
                        {errors.summary && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.summary.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* SEO Keywords / Meta Keywords */}
          <Grid item xs={12}>
            <Card sx={CardStyle}>
              <CardHeader
                title={
                  <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={10}>
                      <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                        {sectionTranslation?.seo?.title}
                      </Typography>
                    </Grid>

                    {false && <Grid item xs={2} container direction="column" alignItems="flex-end">
                      <Button
                        fullWidth
                        variant="contained"
                        color="secondary"
                        onClick={() => {
                          setSeoCheckerModeType("KEYWORD");
                          setSeoCheckerMode(true);
                        }}
                      >
                        Keyword Density
                      </Button>
                    </Grid>}
                  </Grid>
                }
              />
              <CardContent>
                <Grid container spacing={5}>
                  {writingPageConfig?.keywords?.visibility && (
                    <Grid item xs={12} sm={12}>
                      {false && <Stack flexWrap={"wrap"} direction={"row"} gap={2} mb={5} sx={{
                        maxHeight: 180,
                        overflowY: "auto",
                      }}
                      >
                        {keywordLoading ? (
                          Array.from({ length: 20 })?.map((_, index) => {

                            return <Box key={index} sx={{ width: 100 }}>
                              <Skeleton height={40} />
                            </Box>
                          })

                        ) :
                          (newsType?.value !== NEWS_TYPE.BREAKING.value) && keywordSuggestions?.relatedKeywords?.map((eachSuggestionGroup, index) => {
                            if (isNonEmptyArray(eachSuggestionGroup)) {
                              return eachSuggestionGroup?.map((eachSuggestion) => {

                                return <Chip
                                  key={index}
                                  style={{ cursor: "pointer", height: "fit-content", padding: "5px" }}
                                  label={
                                    <Stack direction={"column"} gap={1}>
                                      <span style={{ fontWeight: 700, fontSize: 14 }}>{eachSuggestion?.keyword}</span>
                                      <div style={{ fontWeight: 700 }}>
                                        Difficulty:
                                        <span style={{ fontWeight: 500, padding: "0 5px" }}>{eachSuggestion?.difficulty || 0}</span>
                                      </div>
                                      <div style={{ fontWeight: 700 }}>
                                        Weight:
                                        <span style={{ fontWeight: 500, padding: "0 5px" }}>{eachSuggestion?.weight}</span>
                                      </div>
                                    </Stack>
                                  }
                                  onClick={() => {
                                    setValue('keywords', [...watch('keywords'), eachSuggestion?.keyword])
                                    setKeywordSuggestions({})
                                  }} />
                              })
                            }

                            return null

                          })
                        }
                      </Stack>}

                      <FormControl fullWidth>
                        <Controller
                          name='keywords'
                          control={control}
                          rules={writingPageConfig?.keywords?.rules(action)}
                          render={({ field: { value, onChange } }) => {
                            return (
                              <RepublicTagsInput
                                name='keywords'
                                value={value}
                                onChange={async (keywords) => {
                                  onChange(keywords);

                                  if (false && (newsType.value !== NEWS_TYPE.BREAKING.value)) {
                                    if (isNonEmptyArray(keywords)) {
                                      setKeywordSuggestions([]);
                                      let updatedKeywords = keywords?.join(',');
                                      getRelatedKeywords(writePageFormDetails?._id, updatedKeywords, 'in', true);
                                    }

                                    setKeywordDensities(
                                      calculateKeywordDensities(getTextFromHtml(watch('description')), watch('keywords'))
                                    );
                                  }

                                }}
                                keywordCheck={true}
                                error={Boolean(errors.keywords)}
                              />
                            )
                          }}
                        />
                        {errors.keywords && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.keywords?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>


                  )}

                  {false && (newsType?.value !== NEWS_TYPE.BREAKING.value) && writingPageConfig?.keywords?.visibility && (
                    <Grid item xs={12} sm={4}>
                      <div style={{ height: 350, width: '100%' }}>
                        <DataGrid
                          rows={rows}
                          columns={columns}
                          pageSize={5}
                          rowsPerPageOptions={[5]}
                          disableSelectionOnClick
                          hideFooter
                        />
                      </div>
                    </Grid>
                  )}

                  {writingPageConfig?.metaTitle?.visibility && (
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='metaTitle'
                          control={control}
                          rules={writingPageConfig?.metaTitle?.rules(watch('keywords'))}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.metaTitle?.rules(watch('keywords'))

                            return (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(formFieldsTranslation?.metaTitle, !rules?.required)}
                                onChange={onChange}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.metaTitle)}
                              />
                            )
                          }}
                        />
                        {errors.metaTitle && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.metaTitle?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {false && writingPageConfig?.metaKeywords?.visibility && (
                    <Grid item xs={12} sm={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='metaKeywords'
                          control={control}
                          rules={writingPageConfig?.metaKeywords?.rules}
                          render={({ field: { value, onChange } }) => (
                            <RepublicTagsInput
                              name='metaKeywords'
                              value={value}
                              onChange={onChange}
                              placeHolder='Enter Meta Keywords'
                              helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                              error={Boolean(errors.metaKeywords)}
                            />
                          )}
                        />
                        {errors.metaKeywords && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.metaKeywords?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}

                  {writingPageConfig?.metaDescription?.visibility && (
                    <Grid item xs={12} sm={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='metaDescription'
                          control={control}
                          rules={writingPageConfig?.metaDescription?.rules(watch('keywords'))}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.metaDescription?.rules(watch('keywords'))

                            return (
                              <TextField
                                rows={3}
                                multiline
                                value={value}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.metaDescription,
                                  !writingPageConfig?.metaDescription?.rules(watch('keywords'))?.required
                                )}
                                onChange={onChange}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.metaDescription)}
                              />
                            )
                          }}
                        />
                        {errors.metaDescription && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.metaDescription.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {writingPageConfig?.live_blog_headline?.visibility && (
            <Grid item xs={12}>
              <Card sx={{ ...CardStyle, ...{ marginTop: '20px' } }}>
                <CardHeader
                  title={
                    <>
                      <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                        Live Blog (Intro)
                      </Typography>

                      <Grid width={'100%'} container alignItems={'center'} justifyContent={'center'}>
                        <Grid item xs={1} container direction="column" alignItems="center">
                          <Typography variant="h6">{formFieldsTranslation?.bodyCopy?.words}</Typography>
                          <Typography variant="h4" color="red" fontWeight={800}>
                            {getWordAndCharaterCount(filterDescription(watch('live_blog_headline')))?.word?.toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={1} container direction="column" alignItems="center">
                          <Typography variant="h6">{formFieldsTranslation?.bodyCopy?.characters}</Typography>
                          <Typography variant="h4" color="red" fontWeight={800}>
                            {getWordAndCharaterCount(filterDescription(watch('live_blog_headline')))?.char?.toLocaleString()}
                          </Typography>
                        </Grid>
                      </Grid>
                    </>
                  }
                />
                <CardContent>
                  {writingPageConfig?.live_blog_headline?.visibility && (
                    <Grid item xs={12}>
                      <Grid container>
                        <FormControl fullWidth>
                          <Controller
                            name='live_blog_headline'
                            control={control}
                            rules={writingPageConfig?.live_blog_headline?.rules()}
                            render={({ field: { value, onChange } }) => (
                              <RepublicEditor
                                value={value}
                                height={'30vh'}
                                onChange={data => {
                                  onChange(data)
                                  setValue('live_blog_headline', data)
                                }}
                                error={Boolean(errors.live_blog_headline)}
                              />
                            )}
                          />
                          {errors.live_blog_headline && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.live_blog_headline.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    </Grid>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )}

          {writingPageConfig?.live_blog_conclusion?.visibility && (
            <Grid item xs={12}>
              <Card sx={{ ...CardStyle }}>
                <CardHeader
                  title={
                    <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                      Live Blog (Outro)
                    </Typography>
                  }
                />
                <CardContent>
                  {writingPageConfig?.live_blog_conclusion?.visibility && (
                    <Grid item xs={12}>
                      <Grid container>
                        <FormControl fullWidth>
                          <Controller
                            name='live_blog_conclusion'
                            control={control}
                            rules={writingPageConfig?.live_blog_conclusion?.rules()}
                            render={({ field: { value, onChange } }) => (
                              <RepublicEditor
                                value={value}
                                height={'30vh'}
                                onChange={data => {
                                  onChange(data)
                                  setValue('live_blog_conclusion', data)
                                }}
                                error={Boolean(errors.live_blog_conclusion)}
                              />
                            )}
                          />
                          {errors.live_blog_conclusion && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.live_blog_conclusion.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    </Grid>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* CK Editor */}
          {(writingPageConfig?.description?.visibility ||
            writingPageConfig?.descriptionOnModal?.visibility ||
            writingPageConfig?.mediaItems?.visibility
          ) && (
              <Grid item xs={12}>
                <Card sx={{ ...CardStyle, ...{ height: '100vh', overflow: 'auto' } }}>
                  <CardHeader
                    title={
                      <Grid container alignItems="center" spacing={2}>
                        <Grid item xs={3}>
                          <Typography color="red" textTransform="uppercase" fontWeight={600} fontSize={21}>
                            {sectionTranslation?.body?.title}
                          </Typography>
                        </Grid>

                        {writingPageConfig?.description?.visibility && (
                          <>
                            <Grid item xs={1} container direction="column" alignItems="center">
                              <Typography variant="h6">{formFieldsTranslation?.bodyCopy?.words}</Typography>
                              <Typography variant="h4" color="red" fontWeight={800}>
                                {getWordAndCharaterCount(filterDescription(watch('description')))?.word?.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={1} container direction="column" alignItems="center">
                              <Typography variant="h6">{formFieldsTranslation?.bodyCopy?.characters}</Typography>
                              <Typography variant="h4" color="red" fontWeight={800}>
                                {getWordAndCharaterCount(filterDescription(watch('description')))?.char?.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={1} container direction="column" alignItems="center">
                              <Typography variant="h6">{formFieldsTranslation?.bodyCopy?.plagiarism}</Typography>
                              <Typography variant="h4" color="red" fontWeight={800}>
                                {`${writePageFormDetails?.plagiarismScore || 0}%`}
                              </Typography>
                            </Grid>
                            <Grid item xs={1} container direction="column" alignItems="center">
                              <Typography variant="h6">{formFieldsTranslation?.bodyCopy?.unique}</Typography>
                              <Typography variant="h4" color="red" fontWeight={800}>
                                {`${100 - (writePageFormDetails?.plagiarismScore || 0)}%`}
                              </Typography>
                            </Grid>
                          </>
                        )}

                        {/* {watch('description')?.length > 0 && roleBasedStoryConfig?.showGenerateStoryUsingAI && (
                          <Grid item xs={3} container direction="column" alignItems="flex-end">
                            <Button
                              disabled={!watch('description')?.length}
                              variant="contained"
                              type="button"
                              onClick={generateStoryByAI}
                            >
                              Re-Write Story By AI
                            </Button>
                          </Grid>
                        )}

                        {writePageFormDetails?.description && (
                          <Grid item xs={2} container direction="column" alignItems="flex-end">
                            <Button
                              fullWidth
                              variant="contained"
                              color="secondary"
                              onClick={() => {
                                setSeoCheckerModeType("PLAGIARISM");
                                setSeoCheckerMode(true);
                              }}
                            >
                              Check SEO
                            </Button>
                          </Grid>
                        )} */}
                      </Grid>
                    }
                  />
                  <CardContent>
                    <Grid container spacing={5} justifyContent={'center'}>
                      {writingPageConfig?.description?.visibility && (
                        <>
                          <Grid item xs={12}>
                            <Grid container spacing={3}>
                              {keywordDensities &&
                                Object.entries(keywordDensities)?.map((eachKeyword, index) => {
                                  const [keyword, keywordInfo] = eachKeyword

                                  const style = (keywordDensity = 0, fontWeight = 600) => {
                                    return {
                                      color: keywordDensity < 1 ? null : 'green',
                                      fontWeight: fontWeight
                                    }
                                  }

                                  return (
                                    <Grid key={index} item xs={1.5}>
                                      <Stack>
                                        <Typography style={style(keywordInfo?.density, 700)}>{`${index + 1
                                          }) ${keyword}`}</Typography>
                                        <Typography
                                          style={style(keywordInfo?.density)}
                                        >{`${formFieldsTranslation?.bodyCopy?.density}: ${keywordInfo?.density}%`}</Typography>
                                        <Typography
                                          style={style(keywordInfo?.density)}
                                        >{`${formFieldsTranslation?.bodyCopy?.count}: ${keywordInfo?.count}`}</Typography>
                                      </Stack>
                                    </Grid>
                                  )
                                })}
                            </Grid>
                          </Grid>
                          <Grid item xs={12}>
                            {errors.description && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
                            )}
                            <FormControl fullWidth>
                              <Controller
                                name='description'
                                control={control}
                                rules={writingPageConfig?.description?.rules(action, watch('keywords'), domains)}
                                render={({ field: { value, onChange } }) => (
                                  <RepublicEditor
                                    key={categorySlug}
                                    value={value}
                                    onChange={data => {
                                      onChange(data)
                                      setEditorDescription(data)
                                      setKeywordDensities(
                                        calculateKeywordDensities(getTextFromHtml(data), watch('keywords'))
                                      )
                                    }}

                                    // onBlur={() => {
                                    //   if (!locked() && hasAtleastOneAccess() && saveMode === SAVE_MODE.UPDATE) {
                                    //     performAutoSave()
                                    //   }
                                    // }}
                                    error={Boolean(errors.description)}
                                    categorySlug={categorySlug}
                                  />
                                )}
                              />
                              {errors.description && (
                                <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
                              )}
                            </FormControl>
                          </Grid>
                        </>
                      )}

                      {writingPageConfig?.descriptionOnModal?.visibility && (
                        <Grid item xs={12}>
                          <Grid container>
                            <Grid item xs={12} display={'flex'} justifyContent={'end'}>
                              <Button
                                size='small'
                                variant='contained'
                                startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                                onClick={onDescripitionModalOpen}
                              >
                                {actionsTranslation?.addSection}
                              </Button>
                            </Grid>
                          </Grid>

                          <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                            <DragDropContext onDragEnd={onDragEnd}>
                              <Droppable droppableId='droppable-list'>
                                {provided => (
                                  <div ref={provided.innerRef} {...provided.droppableProps}>
                                    {descriptionDetails?.map((descriptionDetail, index) => {
                                      return (
                                        <Draggable
                                          key={descriptionDetail.id ?? descriptionDetail._id}
                                          draggableId={descriptionDetail.id ?? descriptionDetail._id}
                                          index={index}
                                        >
                                          {(provided, snapshot) => (
                                            <>
                                              <ListItem
                                                key={descriptionDetail.id ?? descriptionDetail._id}
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                {...provided.dragHandleProps}
                                                className={snapshot.isDragging ? classes.draggingListItem : ''}
                                                alignItems='flex-center'
                                                secondaryAction={
                                                  <Checkbox
                                                    key={descriptionDetail.id ?? descriptionDetail._id}
                                                    edge='end'
                                                    onChange={event => {
                                                      onDescriptionDetailUpdate(
                                                        'pin',
                                                        event.currentTarget.checked,
                                                        descriptionDetail
                                                      )
                                                    }}
                                                    checked={descriptionDetail?.pin}
                                                  />
                                                }
                                              >
                                                <ListItem dense>
                                                  <ListItemAvatar>
                                                    <img
                                                      alt='Rlogo'
                                                      style={{ width: 'fit-containt', aspectRatio: 1 }}
                                                      src={REPUBLIC_LOGO_PATH}
                                                    />
                                                  </ListItemAvatar>
                                                  <ListItemText
                                                    primary={
                                                      <Typography
                                                        sx={{ display: 'inline' }}
                                                        component='span'
                                                        variant='h6'
                                                        color='text.primary'
                                                      >
                                                        {descriptionDetail?.header}
                                                      </Typography>
                                                    }
                                                    secondary={
                                                      <>
                                                        <Typography
                                                          sx={{ display: 'inline' }}
                                                          component='span'
                                                          variant='body2'
                                                          color='text.primary'
                                                        >
                                                          {getTextFromHtml(descriptionDetail?.text)}
                                                        </Typography>
                                                      </>
                                                    }
                                                  />
                                                  <ListItemIcon
                                                    style={{
                                                      display: 'flex',
                                                      gap: 15,
                                                      justifyContent: 'end',
                                                      alignItems: 'center'
                                                    }}
                                                  >
                                                    <Icon
                                                      icon={'iconamoon:edit-light'}
                                                      style={{ cursor: 'pointer' }}
                                                      onClick={() => {
                                                        onDescriptionDetailsEdit(index)
                                                      }}
                                                    />
                                                    <Icon
                                                      icon={'ic:baseline-delete'}
                                                      style={{ cursor: 'pointer' }}
                                                      onClick={() => {
                                                        onDescriptionDetailsDelete(index)
                                                      }}
                                                    />
                                                  </ListItemIcon>
                                                </ListItem>
                                              </ListItem>
                                              <Divider
                                                variant='fullWidth'

                                              // style={{ borderBottom: '2px solid' }}
                                              />
                                            </>
                                          )}
                                        </Draggable>
                                      )
                                    })}
                                  </div>
                                )}
                              </Droppable>
                            </DragDropContext>
                          </List>
                        </Grid>
                      )}

                      {writingPageConfig?.mediaItems?.visibility && (
                        <Grid item xs={12}>
                          <Grid container>
                            <Grid item xs={12} sx={{ px: 0 }} display={'flex'} justifyContent={'end'}>
                              <Button
                                size='small'
                                variant='contained'
                                startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                                onClick={onMediaItemsModalOpen}
                              >
                                {actionsTranslation?.addMediaItems}
                              </Button>
                            </Grid>
                          </Grid>

                          <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                            <Grid container spacing={5} sx={{ display: 'flex', flexWrap: 'nowrap', overflow: 'auto' }}>
                              {mediaItems?.map((eachItem, index) => {
                                return (
                                  <Grid key={index} item xs={3} sx={{ minWidth: '20%', width: '30%' }}>
                                    <BannerImageCard
                                      title={eachItem?.title}
                                      imgSrc={eachItem?.image ? getFullImageUrl(eachItem?.image) : REPUBLIC_LOGO_PATH}
                                      onCloseHandler={() => {
                                        onMediaItemDelete(eachItem.id)
                                      }}
                                      onEditHandler={() => {
                                        onMediaItemEdit(eachItem.id)
                                      }}
                                    />
                                  </Grid>
                                )
                              })}
                            </Grid>
                          </List>
                        </Grid>
                      )}
                    </Grid>

                  </CardContent>
                </Card>

              </Grid>
            )}

          {/* AI Summary */}
          {writingPageConfig?.aiSummary?.visibility && (
            <Grid item xs={12}>
              <Card sx={{ ...CardStyle, ...{ height: '80vh', overflow: 'auto' } }}>
                <CardHeader
                  title={
                    <Grid container alignItems="center" spacing={2}>
                      <Grid item xs={3}>
                        <Typography color="red" textTransform="uppercase" fontWeight={600} fontSize={21}>
                          {sectionTranslation?.aiSummary?.title}
                        </Typography>
                      </Grid>
                    </Grid>
                  }
                />
                <CardContent>
                  <Grid container spacing={5} justifyContent={'center'}>
                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', gap: '20px' }}>
                      <Button
                        type='button'
                        size='small'
                        variant='outlined'
                        onClick={() => {
                          performGenerateAiSummary()
                        }}
                      >
                        {actionsTranslation?.generateAiSummary}
                      </Button>
                      <Button
                        type='button'
                        size='small'
                        variant='outlined'
                        onClick={() => {
                          setMode(SAVE_MODE.CREATE)
                          setAiSummaryModalVisibility(true)
                        }}
                      >
                        {actionsTranslation?.addAiSummary}
                      </Button>
                    </Grid>
                    <Grid item xs={12}>
                      <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                        <DragDropContext onDragEnd={onDragEndAiSummaryList}>
                          <Droppable droppableId='droppable-list'>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.droppableProps}
                                style={{ width: '100%' }} // optional, just to ensure full width
                              >
                                {aiSummaryDetails?.map((aiSummaryPoint, index) => (
                                  <Draggable
                                    key={aiSummaryPoint?.id ?? aiSummaryPoint?._id}
                                    draggableId={aiSummaryPoint?.id ?? aiSummaryPoint?._id}
                                    index={index}
                                  >
                                    {(provided, snapshot) => (
                                      <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        className={snapshot.isDragging ? classes.draggingListItem : ''}
                                      >
                                        <ListItem
                                          dense
                                          sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'flex-start',
                                            gap: 1.5,
                                            borderBottom: '1px solid #e0e0e0',
                                            paddingY: 2,
                                            paddingX: 1,
                                            backgroundColor: snapshot.isDragging ? '#f5f5f5' : 'background.paper',
                                            borderRadius: 1,
                                          }}
                                        >
                                          <Box
                                            sx={{
                                              display: 'flex',
                                              width: '100%',
                                              justifyContent: 'space-between',
                                              alignItems: 'flex-start',
                                            }}
                                          >
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                              <Icon icon="bi:dot" style={{ marginTop: 3 }} />
                                              <Typography variant="h6" color="text.primary">
                                                {aiSummaryPoint?.point}
                                              </Typography>
                                            </Box>

                                            <Box sx={{ display: 'flex', gap: 2 }}>
                                              <Icon
                                                icon="iconamoon:edit-light"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => onAiSummaryDetailEdit(index)}
                                              />
                                              <Icon
                                                icon="ic:baseline-delete"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => onAiSummaryDetailDelete(index)}
                                              />
                                            </Box>
                                          </Box>
                                        </ListItem>

                                        <Divider variant="fullWidth" />
                                      </div>
                                    )}
                                  </Draggable>
                                ))}
                                {provided.placeholder}
                              </div>
                            )}
                          </Droppable>
                        </DragDropContext>
                      </List>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

            </Grid>
          )}

          {/* QUESTIONNAIRE */}
          {writingPageConfig?.questionnaire?.visibility && (
            <Grid item xs={12}>
              <Card sx={{ ...CardStyle, ...{ height: '80vh', overflow: 'auto' } }}>
                <CardHeader
                  title={
                    <Grid container alignItems="center" spacing={2}>
                      <Grid item xs={3}>
                        <Typography color="red" textTransform="uppercase" fontWeight={600} fontSize={21}>
                          {sectionTranslation?.questionnaire?.title}
                        </Typography>
                      </Grid>
                    </Grid>
                  }
                />
                <CardContent>
                  <Grid container spacing={5} justifyContent={'center'}>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='questionnaireTitle'
                          control={control}
                          rules={writingPageConfig?.questionnaire?.title?.rules ?? {}}
                          render={({ field: { value, onChange } }) => {
                            const rules = writingPageConfig?.questionnaire?.title?.rules

                            return (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(formFieldsTranslation?.questionnaire?.title, !rules?.required)}
                                onChange={onChange}
                                helperText={`${value?.length ?? 0}/${rules?.maxLength?.value ?? 0}`}
                                error={Boolean(errors.questionnaireTitle)}
                              />
                            )
                          }}
                        />
                        {errors.questionnaireTitle && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors?.questionnaireTitle?.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Button
                        type='button'
                        size='small'
                        variant='contained'
                        startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                        onClick={() => {
                          setMode(SAVE_MODE.CREATE)
                          setQuestionnaireFaqModalVisibility(true)
                        }}
                      >
                        {actionsTranslation?.addQuestionnaireFaq}
                      </Button>
                    </Grid>
                    <Grid item xs={12}>
                      <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                        <DragDropContext onDragEnd={onDragEndQuestionnaireFaqList}>
                          <Droppable droppableId='droppable-list'>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.droppableProps}
                                style={{ width: '100%' }} // optional, just to ensure full width
                              >
                                {questionnaireFaqDetails?.map((faqDetails, index) => (
                                  <Draggable
                                    key={faqDetails?.id ?? faqDetails?._id}
                                    draggableId={faqDetails?.id ?? faqDetails?._id}
                                    index={index}
                                  >
                                    {(provided, snapshot) => (
                                      <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        className={snapshot.isDragging ? classes.draggingListItem : ''}
                                      >
                                        <ListItem
                                          dense
                                          sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'flex-start',
                                            gap: 1.5,
                                            borderBottom: '1px solid #e0e0e0',
                                            paddingY: 2,
                                            paddingX: 1,
                                            backgroundColor: snapshot.isDragging ? '#f5f5f5' : 'background.paper',
                                            borderRadius: 1,
                                          }}
                                        >
                                          <Box
                                            sx={{
                                              display: 'flex',
                                              width: '100%',
                                              justifyContent: 'space-between',
                                              alignItems: 'flex-start',
                                            }}
                                          >
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                              <Icon icon="bi:dot" style={{ marginTop: 3 }} />
                                              <Typography variant="h6" color="text.primary">
                                                {faqDetails?.question}
                                              </Typography>
                                            </Box>

                                            <Box sx={{ display: 'flex', gap: 2 }}>
                                              <Icon
                                                icon="iconamoon:edit-light"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => onQuestionnaireFaqEdit(index)}
                                              />
                                              <Icon
                                                icon="ic:baseline-delete"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => onQuestionnaireFaqDelete(index)}
                                              />
                                            </Box>
                                          </Box>

                                          <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ paddingLeft: 4.5, whiteSpace: 'pre-line' }}
                                          >
                                            {faqDetails?.answer}
                                          </Typography>
                                        </ListItem>

                                        <Divider variant="fullWidth" />
                                      </div>
                                    )}
                                  </Draggable>
                                ))}
                                {provided.placeholder}
                              </div>
                            )}
                          </Droppable>
                        </DragDropContext>
                      </List>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <Controller
                          name='questionnaireAdditionalText'
                          control={control}
                          rules={writingPageConfig?.additionalText?.rules}
                          render={({ field: { value, onChange } }) => (
                            <RepublicEditor
                              placeholder='Addtional Text'
                              key={categorySlug}
                              height='100%'
                              value={value}
                              onChange={data => {
                                onChange(data)
                              }}
                              error={Boolean(errors.questionnaireAdditionalText)}
                              categor ySlug={categorySlug}
                            />
                          )}
                        />
                        {errors.questionnaireAdditionalText && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.questionnaireAdditionalText.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

            </Grid>
          )}

          {/* INSHORTS */}
          {writingPageConfig?.inshorts?.visibility && (
            <Grid item xs={12}>
              <Card sx={{ ...CardStyle, ...{ height: '50vh', overflow: 'auto' } }}>
                <CardHeader
                  title={
                    <Grid container alignItems="center" spacing={2}>
                      <Grid item xs={3}>
                        <Typography color="red" textTransform="uppercase" fontWeight={600} fontSize={21}>
                          {sectionTranslation?.inshorts?.title}
                        </Typography>
                      </Grid>
                    </Grid>
                  }
                />
                <CardContent>
                  <Grid container spacing={5} justifyContent={'center'}>
                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Button
                        type='button'
                        size='small'
                        variant='contained'
                        startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                        onClick={() => {
                          setMode(SAVE_MODE.CREATE)
                          setInshortModalVisibility(true)
                        }}
                      >
                        {actionsTranslation?.addInshort}
                      </Button>
                    </Grid>
                    <Grid item xs={12}>
                      <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                        <DragDropContext onDragEnd={onDragEndInshortList}>
                          <Droppable droppableId='droppable-list'>
                            {provided => (
                              <div ref={provided.innerRef} {...provided.droppableProps}>
                                {inshortDetails?.map((inshortDetail, index) => {
                                  return (
                                    <Draggable
                                      key={inshortDetail?.id ?? inshortDetail?._id}
                                      draggableId={inshortDetail?.id ?? inshortDetail?._id}
                                      index={index}
                                    >
                                      {(provided, snapshot) => (
                                        <>
                                          <ListItem
                                            key={inshortDetail?.id ?? inshortDetail?._id}
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            className={snapshot.isDragging ? classes.draggingListItem : ''}
                                            alignItems='flex-center'
                                          >
                                            <ListItem dense>
                                              <ListItemText
                                                primary={
                                                  <Typography
                                                    sx={{ display: 'flex', alignItems: 'center' }}
                                                    component='span'
                                                    variant='h6'
                                                    color='text.primary'
                                                  >
                                                    <Icon
                                                      icon={'bi:dot'}
                                                      style={{ cursor: 'pointer' }}
                                                    />
                                                    {inshortDetail?.title}
                                                  </Typography>
                                                }
                                              />
                                              <ListItemIcon
                                                style={{
                                                  display: 'flex',
                                                  gap: 15,
                                                  justifyContent: 'end',
                                                  alignItems: 'center'
                                                }}
                                              >
                                                <Icon
                                                  icon={'iconamoon:edit-light'}
                                                  style={{ cursor: 'pointer' }}
                                                  onClick={() => {
                                                    onInshortDetailEdit(index)
                                                  }}
                                                />
                                                <Icon
                                                  icon={'ic:baseline-delete'}
                                                  style={{ cursor: 'pointer' }}
                                                  onClick={() => {
                                                    onInshortDetailDelete(index)
                                                  }}
                                                />
                                              </ListItemIcon>
                                            </ListItem>
                                          </ListItem>
                                          <Divider variant='fullWidth' />
                                        </>
                                      )}
                                    </Draggable>
                                  )
                                })}
                              </div>
                            )}
                          </Droppable>
                        </DragDropContext>
                      </List>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

            </Grid>
          )}

          {/* Link Stories */}
          {(writingPageConfig?.recommendedStory?.visibility || writingPageConfig?.interLinkStory?.visibility || writingPageConfig?.also_read_story?.visibility) && (
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardHeader
                  title={
                    <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                      {sectionTranslation?.linkStories?.title}
                    </Typography>
                  }
                />
                <CardContent>
                  <Grid container spacing={2}>

                    {writingPageConfig?.interLinkStory?.visibility && (
                      <Grid item xs={12} lg={4} sx={{ borderRight: '1px solid #e0e0e0', paddingRight: 2 }}>
                        <Badge badgeContent={pickedStories.interlink?.selected?.length} color='primary'>
                          <Button
                            onClick={() => {
                              setAddStoryType(ADD_STORY_TYPE.INTERLINK)
                            }}
                          >
                            {formFieldsTranslation?.nextStory}
                          </Button>
                        </Badge>
                        <Grid container display={'flex'} flexWrap={'nowrap'} overflow={'auto'} gap={2}>
                          {pickedStories.interlink?.selected?.map((pickedStoryInfo, index) => {
                            return (
                              <Grid key={index} item xs={6} sx={{ minWidth: '55%' }}>
                                <CardWithImage
                                  key={index}
                                  onCloseHandler={() => {
                                    removeFromLinkedStories(pickedStoryInfo, ADD_STORY_TYPE.INTERLINK)
                                  }}
                                  title={pickedStoryInfo?.mid_heading || pickedStoryInfo?.small_heading || pickedStoryInfo?.long_heading || 'No headline assigned'}
                                  imgSrc={generateAspectRatioImageURL(
                                    pickedStoryInfo?.image ?? pickedStoryInfo?.images,
                                    IMAGE_ASPECT_RATIO['1_1'].key
                                  )}
                                />
                              </Grid>
                            )
                          })}
                        </Grid>
                      </Grid>
                    )}

                    {writingPageConfig?.recommendedStory?.visibility && (
                      <Grid item xs={12} lg={4}>
                        <Badge badgeContent={pickedStories.recommended?.selected?.length} color='primary'>
                          <Button
                            onClick={() => {
                              setAddStoryType(ADD_STORY_TYPE.RECOMMENDED)
                            }}
                          >
                            {formFieldsTranslation?.recommendedStory}
                          </Button>
                        </Badge>
                        <Grid container display={'flex'} flexWrap={'nowrap'} overflow={'auto'} gap={2}>
                          {pickedStories.recommended?.selected?.map((pickedStoryInfo, index) => {
                            return (
                              <Grid key={index} item xs={6} sx={{ minWidth: '55%' }}>
                                <CardWithImage
                                  key={index}
                                  onCloseHandler={() => {
                                    removeFromLinkedStories(pickedStoryInfo, ADD_STORY_TYPE.RECOMMENDED)
                                  }}
                                  title={pickedStoryInfo?.mid_heading || pickedStoryInfo?.small_heading || pickedStoryInfo?.long_heading || 'No headline assigned'}
                                  imgSrc={generateAspectRatioImageURL(
                                    pickedStoryInfo?.image ?? pickedStoryInfo?.images,
                                    IMAGE_ASPECT_RATIO['1_1'].key
                                  )}
                                />
                              </Grid>
                            )
                          })}
                        </Grid>
                      </Grid>
                    )}

                    {writingPageConfig?.also_read_story?.visibility && (
                      <Grid item xs={12} lg={4}>
                        <Badge badgeContent={pickedStories.also_read_story?.selected?.length} color='primary'>
                          <Button
                            onClick={() => {
                              setAddStoryType(ADD_STORY_TYPE.ALSO_READ)
                            }}
                          >
                            {formFieldsTranslation?.alsoReadStory}
                          </Button>
                        </Badge>
                        <Grid container display={'flex'} flexWrap={'nowrap'} overflow={'auto'} gap={2}>
                          {pickedStories.also_read_story?.selected?.map((pickedStoryInfo, index) => {
                            return (
                              <Grid key={index} item xs={6} sx={{ minWidth: '55%' }}>
                                <CardWithImage
                                  key={index}
                                  onCloseHandler={() => {
                                    removeFromLinkedStories(pickedStoryInfo, ADD_STORY_TYPE.ALSO_READ)
                                  }}
                                  title={pickedStoryInfo?.mid_heading || pickedStoryInfo?.small_heading || pickedStoryInfo?.long_heading || 'No headline assigned'}
                                  imgSrc={generateAspectRatioImageURL(
                                    pickedStoryInfo?.image ?? pickedStoryInfo?.images,
                                    IMAGE_ASPECT_RATIO['1_1'].key
                                  )}
                                />
                              </Grid>
                            )
                          })}
                        </Grid>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}


          {/* Gallery Section: Only show for REGULAR (Text Story) type */}
          {watch('storyType') === STORY_TYPE.REGULAR.value && writingPageConfig?.description?.visibility && (
              
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardHeader
                  title={
                    <Typography color='red' textTransform='uppercase' fontWeight={600} fontSize={21}>
                      Gallery
                    </Typography>
                  }
                />
                <CardContent>
                  <Grid container spacing={4}>
                    {(() => {
                      const galleryIndex = 0
                      const gallery = storyGalleries?.[galleryIndex]
                      const galleryName = 'Gallery'
                      const galleryImages = gallery?.images ?? []
                      const isGalleryFull = (galleryImages?.length ?? 0) >= 5

                      return (
                        <Grid item xs={12} key={galleryName}>
                          <Box
                            sx={{
                              position: 'relative',
                              overflow: 'hidden',
                              p: { xs: 3, md: 4 },
                              border: '1px solid',
                              borderColor: 'divider',
                              borderRadius: 3,
                              background: theme =>
                                `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[50]} 55%, ${theme.palette.background.paper} 100%)`,
                              boxShadow: '0 20px 45px rgba(15, 23, 42, 0.08)',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                inset: 0,
                                background:
                                  'radial-gradient(circle at top right, rgba(220, 38, 38, 0.10), transparent 28%), radial-gradient(circle at bottom left, rgba(249, 115, 22, 0.08), transparent 32%)',
                                pointerEvents: 'none'
                              }
                            }}
                          >
                            <Grid container spacing={3} alignItems='center' justifyContent='space-between' sx={{ position: 'relative', zIndex: 1 }}>
                              <Grid item xs={12} md={6}>
                                <Stack spacing={1.5}>
                                  <Stack direction='row' spacing={1.5} alignItems='center' flexWrap='wrap'>
                                    <Typography variant='h5' fontWeight={700}>
                                      {galleryName}
                                    </Typography>
                                    <Chip
                                      size='small'
                                      color={isGalleryFull ? 'success' : 'warning'}
                                      label={isGalleryFull ? 'Gallery Full' : `${galleryImages?.length ?? 0}/5 Images`}
                                      sx={{ fontWeight: 700 }}
                                    />
                                  </Stack>
                                </Stack>
                              </Grid>
                              <Grid item xs={12} md='auto'>
                                <Badge badgeContent={galleryImages?.length ?? 0} color='primary' sx={{ '& .MuiBadge-badge': { fontWeight: 700 } }}>
                                  <Button
                                    variant={isGalleryFull ? 'outlined' : 'contained'}
                                    type='button'
                                    disabled={isGalleryFull}
                                    startIcon={<Icon icon='mdi:image-multiple' />}
                                    sx={{
                                      minWidth: 220,
                                      minHeight: 48,
                                      px: 3,
                                      borderRadius: 999,
                                      boxShadow: isGalleryFull ? 'none' : '0 14px 28px rgba(220, 38, 38, 0.18)',
                                      background: isGalleryFull
                                        ? undefined
                                        : 'linear-gradient(90deg, #d32f2f 0%, #f97316 100%)',
                                      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                                      '&:hover': isGalleryFull
                                        ? undefined
                                        : {
                                          transform: 'translateY(-2px)',
                                          boxShadow: '0 18px 32px rgba(220, 38, 38, 0.24)',
                                          background: 'linear-gradient(90deg, #c62828 0%, #ea580c 100%)'
                                        }
                                    }}
                                    onClick={() => {
                                      onImageGalleryModalOpen(galleryIndex)
                                    }}
                                  >
                                    {isGalleryFull ? '5 Images Added' : 'Browse Image Gallery'}
                                  </Button>
                                </Badge>
                              </Grid>
                            </Grid>

                            {isNonEmptyArray(galleryImages) && (
                              <Box
                                ref={gallerySliderRef}
                                sx={{
                                  mt: 4,
                                  px: 0.5,
                                  pb: 1,
                                  overflowX: 'auto',
                                  position: 'relative',
                                  zIndex: 1,
                                  scrollSnapType: 'x proximity',
                                  cursor: 'grab',
                                  touchAction: 'pan-x',
                                  userSelect: 'none',
                                  '&::-webkit-scrollbar': {
                                    height: 8
                                  },
                                  '&::-webkit-scrollbar-thumb': {
                                    backgroundColor: 'rgba(148, 163, 184, 0.55)',
                                    borderRadius: 999
                                  },
                                  '&:active': {
                                    cursor: 'grabbing'
                                  }
                                }}
                                onMouseDown={event => {
                                  startGalleryDrag(event.clientX)
                                }}
                                onMouseMove={event => {
                                  moveGalleryDrag(event.clientX)
                                }}
                                onMouseUp={endGalleryDrag}
                                onMouseLeave={endGalleryDrag}
                                onTouchStart={event => {
                                  startGalleryDrag(event.touches[0].clientX)
                                }}
                                onTouchMove={event => {
                                  moveGalleryDrag(event.touches[0].clientX)
                                }}
                                onTouchEnd={endGalleryDrag}
                              >
                                <Grid container display='flex' flexWrap='nowrap' gap={3}>
                                  {galleryImages?.map((galleryImage, index) => (
                                    <Grid
                                      item
                                      key={galleryImage?.id ?? galleryImage?._id ?? galleryImage?.filePath ?? index}
                                      draggable
                                      onDragStart={() => {
                                        draggedGalleryImageIndexRef.current = index
                                      }}
                                      onDragOver={event => {
                                        event.preventDefault()
                                      }}
                                      onDrop={() => {
                                        if (draggedGalleryImageIndexRef.current === null) return

                                        reorderImageGallery(galleryIndex, draggedGalleryImageIndexRef.current, index)
                                        draggedGalleryImageIndexRef.current = null
                                      }}
                                      onDragEnd={() => {
                                        draggedGalleryImageIndexRef.current = null
                                      }}
                                      sx={{
                                        minWidth: { xs: '85%', md: '40%', lg: '28%' },
                                        scrollSnapAlign: 'start',
                                        transition: 'transform 0.28s ease, opacity 0.28s ease',
                                        animation: `fadeInUp 420ms ease ${index * 70}ms both`,
                                        cursor: 'grab',
                                        '@keyframes fadeInUp': {
                                          '0%': {
                                            opacity: 0,
                                            transform: 'translateY(14px)'
                                          },
                                          '100%': {
                                            opacity: 1,
                                            transform: 'translateY(0)'
                                          }
                                        },
                                        '&:hover': {
                                          transform: 'translateY(-6px)'
                                        },
                                        '&:active': {
                                          cursor: 'grabbing'
                                        }
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          p: 0,
                                          borderRadius: 3,
                                          backgroundColor: 'rgba(255,255,255,0.72)',
                                          boxShadow: '0 16px 32px rgba(15, 23, 42, 0.08)',
                                          backdropFilter: 'blur(10px)',
                                          border: '1px solid rgba(255,255,255,0.65)'
                                        }}
                                      >
                                        <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden' }}>
                                          <Box
                                            component='img'
                                            src={generateAspectRatioImageURL(galleryImage, IMAGE_ASPECT_RATIO['16_9'].key)}
                                            alt={galleryImage?.alt ?? galleryImage?.title ?? `Gallery Image ${index + 1}`}
                                            sx={{
                                              width: '100%',
                                              height: 320,
                                              objectFit: 'cover',
                                              display: 'block',
                                              transition: 'transform 0.35s ease',
                                              '.MuiGrid-root:hover &': {
                                                transform: 'scale(1.04)'
                                              }
                                            }}
                                          />
                                          <Box
                                            sx={{
                                              position: 'absolute',
                                              inset: 0,
                                              background: 'linear-gradient(180deg, rgba(15,23,42,0.04) 0%, rgba(15,23,42,0.12) 40%, rgba(15,23,42,0.74) 100%)'
                                            }}
                                          />
                                          <Icon
                                            icon='mdi:close-circle'
                                            fontSize={24}
                                            style={{
                                              position: 'absolute',
                                              top: 12,
                                              right: 12,
                                              cursor: 'pointer',
                                              color: 'white',
                                              filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.35))'
                                            }}
                                            onClick={() => {
                                              removeFromImageGallery(galleryIndex, galleryImage)
                                            }}
                                          />
                                          <Stack
                                            spacing={1}
                                            sx={{
                                              position: 'absolute',
                                              left: 14,
                                              right: 14,
                                              bottom: 14
                                            }}
                                          >
                                            <Stack direction='row' spacing={1} flexWrap='wrap'>
                                              <Chip
                                                size='small'
                                                label={`Image ${index + 1}`}
                                                sx={{
                                                  color: 'common.white',
                                                  backgroundColor: 'rgba(255,255,255,0.16)',
                                                  backdropFilter: 'blur(8px)',
                                                  fontWeight: 700
                                                }}
                                              />
                                            </Stack>
                                            <Typography
                                              variant='h6'
                                              sx={{
                                                color: 'common.white',
                                                fontWeight: 700,
                                                textShadow: '0 4px 18px rgba(0,0,0,0.35)',
                                                display: '-webkit-box',
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: 'vertical',
                                                overflow: 'hidden'
                                              }}
                                            >
                                              {galleryImage?.title ?? galleryImage?.caption ?? galleryImage?.fileName ?? `Gallery Image ${index + 1}`}
                                            </Typography>
                                          </Stack>
                                        </Box>
                                      </Box>
                                    </Grid>
                                  ))}
                                </Grid>
                              </Box>
                            )}

                            {!isNonEmptyArray(galleryImages) && (
                              <Box
                                sx={{
                                  mt: 4,
                                  position: 'relative',
                                  zIndex: 1,
                                  borderRadius: 3,
                                  border: '1px dashed',
                                  borderColor: 'divider',
                                  px: 4,
                                  py: 6,
                                  textAlign: 'center',
                                  background: 'rgba(255,255,255,0.55)'
                                }}
                              >
                                <Stack spacing={1.5} alignItems='center'>
                                  <Box
                                    sx={{
                                      width: 58,
                                      height: 58,
                                      display: 'grid',
                                      placeItems: 'center',
                                      borderRadius: '50%',
                                      background: 'linear-gradient(135deg, rgba(211, 47, 47, 0.12), rgba(249, 115, 22, 0.12))'
                                    }}
                                  >
                                    <Icon icon='mdi:image-album' fontSize={28} />
                                  </Box>
                                  <Typography variant='h6'>No gallery images added yet</Typography>
                                  <Typography variant='body2' color='text.secondary'>
                                    Use the browse button to add up to five images for Gallery.
                                  </Typography>
                                </Stack>
                              </Box>
                            )}
                          </Box>
                        </Grid>
                      )
                    })()}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}
          

          {writingPageConfig?.mustWatchVideo?.visibility && (
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardHeader
                  title={
                    <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                      {sectionTranslation?.mustWatchVideo?.title}
                    </Typography>
                  }
                />
                <CardContent>
                  <Grid container gap={5}>

                    <Grid item xs={12} lg={3}>
                      <FormControl fullWidth>
                        <InputLabel error={Boolean(errors.must_watch_type)}>{formFieldsTranslation?.selectMustWatchVideo}</InputLabel>
                        <Controller
                          name='must_watch_type'
                          control={control}
                          rules={writingPageConfig?.mustWatchVideo?.rules}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              value={value}
                              label={formFieldsTranslation?.selectMustWatchVideo}
                              onChange={event => {
                                onChange(event)
                                setMustWatchVideoType(event.target.value)
                              }}
                              error={Boolean(errors.must_watch_type)}
                            >
                              {writingPageConfig?.mustWatchVideo?.options?.map((eachItem, index) => {
                                return (
                                  <MenuItem
                                    key={index}
                                    value={eachItem.value}
                                  >
                                    {eachItem.display}
                                  </MenuItem>
                                )
                              })}
                            </Select>
                          )}
                        />
                        {errors.must_watch_type && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>

                    {mustWatchVideoType === MUST_WATCH_TYPE.VIDEO_STORY && (
                      <Grid item xs={12} lg={12}>
                        <Badge badgeContent={mustWatchVideoDetails?.filter(eachItem => eachItem)?.length} color='primary'>
                          <Button
                            onClick={() => {
                              setOpenPinStoryModal(true)
                            }}
                          >
                            {formFieldsTranslation?.selectMustWatchVideo}
                          </Button>
                        </Badge>
                        <Grid container display={'flex'} flexWrap={'nowrap'} overflow={'auto'} gap={2}>
                          {isNonEmptyArray(mustWatchVideoDetails) && mustWatchVideoDetails?.filter(eachItem => eachItem)?.map((pickedStoryInfo, index) => {
                            return (
                              <Grid key={index} item xs={6} sx={{ minWidth: '55%' }}>
                                <CardWithImage
                                  key={index}
                                  onCloseHandler={() => {
                                    removeMustWatchVideo(pickedStoryInfo)
                                  }}
                                  title={pickedStoryInfo?.mid_heading}
                                  imgSrc={generateAspectRatioImageURL(
                                    pickedStoryInfo?.image ?? pickedStoryInfo?.images,
                                    IMAGE_ASPECT_RATIO['1_1'].key
                                  )}
                                />
                              </Grid>
                            )
                          })}
                        </Grid>
                      </Grid>
                    )}

                    {mustWatchVideoType === MUST_WATCH_TYPE.YOUTUBE_EMBED && (
                      <Grid item xs={12} lg={12}>
                        <FormControl fullWidth>
                          <Controller
                            name='must_watch_youtube_embed'
                            control={control}
                            rules={{ required: mustWatchVideoType === MUST_WATCH_TYPE.YOUTUBE_EMBED }}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                value={value}
                                rows={3}
                                multiline
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.embedYoutubeVideo,
                                  mustWatchVideoType !== MUST_WATCH_TYPE.YOUTUBE_EMBED
                                )}
                                onChange={onChange}
                                error={Boolean(errors.must_watch_youtube_embed)}
                              />
                            )}
                          />
                          {errors.must_watch_youtube_embed && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.must_watch_youtube_embed.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Story redirect / State / city */}
          {writingPageConfig?.others?.visibility &&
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
                    {writingPageConfig?.storyRedirect?.visibility && (
                      <Grid item xs={8}>
                        <FormControl fullWidth>
                          <Controller
                            name='storyRedirect'
                            control={control}
                            rules={writingPageConfig?.storyRedirect?.rules}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.storyRedirect,
                                  !writingPageConfig?.storyRedirect?.rules?.required
                                )}
                                onChange={onChange}
                                error={Boolean(errors.storyRedirect)}
                              />
                            )}
                          />
                          {errors.storyRedirect && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.storyRedirect.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}
                    {
                      writingPageConfig?.statusCode?.visibility &&
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <Controller
                            name='statusCode'
                            control={control}
                            rules={writingPageConfig?.statusCode?.rules}
                            render={({ field: { value, onChange } }) => (
                              <FormControl fullWidth>
                                <Autocomplete
                                  value={value || null}
                                  options={statusCodeList?.map(eachCode => eachCode?.value)}
                                  getOptionLabel={(code) => statusCodeList?.find(eachCode => eachCode?.value == code)?.label}
                                  onChange={(_, code) => {
                                    onChange(code);
                                  }}
                                  renderInput={(params) => <TextField {...params} label="Select HTTP Status" variant="outlined" />}
                                />
                              </FormControl>
                            )}
                          />
                          {errors.statusCode && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.statusCode.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    }

                    {writingPageConfig?.prefix?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.prefix?.name}
                            control={control}
                            rules={writingPageConfig?.prefix?.rules}
                            render={({ field: { value, onChange } }) => {
                              const prefixList = prefixes?.data?.data ?? []

                              return (
                                <Autocomplete
                                  fullWidth
                                  value={value || null}
                                  options={prefixList?.map(eachPrefix => eachPrefix?._id) ?? []}
                                  getOptionDisabled={prefixId =>
                                    prefixList?.findIndex(
                                      eachPrefix => eachPrefix?._id === prefixId && eachPrefix?.published
                                    ) === -1
                                  }
                                  getOptionLabel={prefixId =>
                                    prefixList?.find(eachPrefix => eachPrefix?._id === prefixId)?.name ?? ''
                                  }
                                  renderOption={(props, prefixId) => {
                                    const selectedPrefix = prefixList?.find(eachPrefix => eachPrefix?._id === prefixId)

                                    return (
                                      <li {...props} key={selectedPrefix?._id}>
                                        {deactivatedLabel(selectedPrefix?.name, selectedPrefix?.published)}
                                      </li>
                                    )
                                  }}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      error={Boolean(errors?.[writingPageConfig?.prefix?.name])}
                                      label={getOptionalOrMandatoryLabel(
                                        formFieldsTranslation?.prefix,
                                        !writingPageConfig?.prefix?.rules?.required
                                      )}
                                    />
                                  )}
                                  onChange={(_, prefixId) => onChange(prefixId)}
                                />
                              )
                            }}
                          />
                          {errors?.[writingPageConfig?.prefix?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.sticker?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.sticker?.name}
                            control={control}
                            rules={writingPageConfig?.sticker?.rules}
                            render={({ field: { value, onChange } }) => {
                              const stickerList = stickers?.data

                              return (
                                <Autocomplete
                                  fullWidth
                                  value={value || null}
                                  options={stickerList?.map(eachSticker => eachSticker?._id) ?? []}
                                  getOptionDisabled={stickerId =>
                                    stickerList?.findIndex(
                                      eachSticker =>
                                        eachSticker._id === stickerId &&
                                        (eachSticker?.published ?? eachSticker?.published == 1)
                                    ) === -1
                                  }
                                  getOptionLabel={stickerId =>
                                    stickerList?.find(eachSticker => eachSticker?._id === stickerId)?.name ?? ''
                                  }
                                  renderOption={(props, stickerId) => {
                                    const selectedSticker = stickerList?.find(
                                      eachSticker => eachSticker?._id === stickerId
                                    )

                                    return (
                                      <li {...props} key={selectedSticker?._id}>
                                        {deactivatedLabel(
                                          selectedSticker?.name,
                                          selectedSticker.published ?? eachSticker?.published == 1
                                        )}
                                      </li>
                                    )
                                  }}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      error={Boolean(errors.sticker)}
                                      label={getOptionalOrMandatoryLabel(
                                        formFieldsTranslation?.sticker,
                                        !writingPageConfig?.sticker?.rules?.required
                                      )}
                                    />
                                  )}
                                  onChange={(_, stickerId) => onChange(stickerId)}
                                />
                              )
                            }}
                          />
                          {errors.sticker && (
                            <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.multiSelectTagManager?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.multiSelectTagManager?.name}
                            control={control}
                            rules={writingPageConfig?.multiSelectTagManager?.rules}
                            render={({ field: { value, onChange } }) => (
                              <Autocomplete
                                multiple
                                fullWidth
                                disableCloseOnSelect
                                getOptionDisabled={tagId =>
                                  tags?.data?.findIndex(eachTag => eachTag?._id === tagId && eachTag?.isActive) === -1
                                }
                                value={value || []}
                                options={tags?.data?.map(eachTag => eachTag?._id) ?? []}
                                getOptionLabel={tagId => tags?.data?.find(eachTag => eachTag?._id === tagId)?.name ?? ''}
                                renderOption={(props, tagId) => {
                                  const selectedTag = tags?.data?.find(eachTag => eachTag?._id === tagId)

                                  return (
                                    <li {...props} key={selectedTag?._id}>
                                      {deactivatedLabel(selectedTag?.name, selectedTag?.isActive)}
                                    </li>
                                  )
                                }}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    error={Boolean(errors[writingPageConfig?.multiSelectTagManager?.name])}
                                    label={getOptionalOrMandatoryLabel(
                                      formFieldsTranslation?.tags,
                                      !writingPageConfig?.multiSelectTagManager?.rules?.required
                                    )}
                                  />
                                )}
                                onChange={(_, tagsId) => {
                                  const selectedTags = tags?.data?.filter(eachTag => tagsId?.includes(eachTag?._id))?.map((eachItem) => eachItem?.name)
                                  setValue(writingPageConfig?.socialHashtags?.name, selectedTags ?? [])
                                  onChange(tagsId)
                                }}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.multiSelectTagManager?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.multiSelectTagManager?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.socialHashtags?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.socialHashtags?.name}
                            control={control}
                            rules={writingPageConfig?.socialHashtags?.rules}
                            render={({ field: { value, onChange } }) => (
                              <RepublicTagsInput
                                name={writingPageConfig?.socialHashtags?.name}
                                placeHolder={writingPageConfig?.socialHashtags?.display}
                                value={value}
                                onChange={onChange}
                                error={Boolean(errors?.[writingPageConfig?.socialHashtags?.name])}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.socialHashtags?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.socialHashtags?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.state?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <SelectState
                          name={writingPageConfig?.state?.name}
                          control={control}
                          errors={errors}
                          label={getOptionalOrMandatoryLabel(
                            formFieldsTranslation?.state,
                            !writingPageConfig?.state?.rules?.required
                          )}
                          rules={writingPageConfig?.state?.rules}
                          onChangeHandler={state => {
                            setSelectedStateAndCity({ state: state, city: '' })
                            reset(formValues => ({
                              ...formValues,
                              city: ''
                            }))
                          }}
                        />
                      </Grid>
                    )}

                    {writingPageConfig?.city?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <SelectCity
                          selectedState={selectedStateAndCity?.state}
                          name={writingPageConfig?.city?.name}
                          control={control}
                          errors={errors}
                          rules={writingPageConfig?.city?.rules}
                          label={getOptionalOrMandatoryLabel(
                            formFieldsTranslation?.city,
                            !writingPageConfig?.city?.rules?.required
                          )}
                          onChangeHandler={city => {
                            setSelectedStateAndCity(prevValue => ({ ...prevValue, city: city }))
                          }}
                        />
                      </Grid>
                    )}

                    {writingPageConfig?.disclaimer?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.disclaimer?.name}
                            control={control}
                            rules={writingPageConfig?.disclaimer?.rules(watch('categoryL1'))}
                            render={({ field: { value, onChange } }) => (
                              <Autocomplete
                                fullWidth
                                disabled={!watch('categoryL1')}
                                value={value || null}
                                getOptionDisabled={disclaimerId =>
                                  disclaimers?.findIndex(
                                    eachDisclaimer => eachDisclaimer?._id === disclaimerId && eachDisclaimer?.isActive
                                  ) === -1
                                }
                                options={disclaimers?.map(eachItem => eachItem?._id) ?? []}
                                getOptionLabel={disclaimerId =>
                                  disclaimers?.find(eachItem => eachItem?._id === disclaimerId)?.title ?? ''
                                }
                                renderOption={(props, disclaimerId) => {
                                  const disclaimer = disclaimers?.find(eachItem => eachItem?._id === disclaimerId)

                                  return (
                                    <li {...props} key={disclaimer?._id}>
                                      {deactivatedLabel(disclaimer?.title, disclaimer?.isActive)}
                                    </li>
                                  )
                                }}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    error={Boolean(errors?.[writingPageConfig?.disclaimer?.name])}
                                    label={getOptionalOrMandatoryLabel(
                                      formFieldsTranslation?.disclaimer,
                                      !writingPageConfig?.disclaimer?.rules(watch('categoryL1'))?.required
                                    )}
                                  />
                                )}
                                onChange={(_, disclaimerId) => {
                                  onChange(disclaimerId)
                                }}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.disclaimer?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.disclaimer?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.playlist?.visibility && (
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <InputLabel error={Boolean(errors.playlist)}></InputLabel>
                          <Controller
                            name={writingPageConfig?.playlist?.name}
                            control={control}
                            rules={writingPageConfig?.playlist?.rules}
                            render={({ field: { value, onChange } }) => (
                              <Autocomplete
                                fullWidth
                                multiple
                                disableCloseOnSelect
                                value={value || null}
                                options={playlistResponse?.map(eachItem => eachItem?._id) ?? []}
                                getOptionDisabled={playlistId =>
                                  playlistResponse?.findIndex(
                                    eachPlaylist => eachPlaylist?._id === playlistId && eachPlaylist?.isActive
                                  ) === -1
                                }
                                getOptionLabel={playlistId => {
                                  const playlistDetails = playlistResponse?.find(eachItem => eachItem?._id === playlistId)

                                  return playlistDetails?.name ?? playlistDetails?.meta_title ?? ''
                                }}
                                renderOption={(props, playlistId) => {
                                  const playlistDetails = playlistResponse?.find(eachItem => eachItem?._id === playlistId)

                                  return (
                                    <li {...props} key={playlistDetails?._id}>
                                      {deactivatedLabel(
                                        playlistDetails?.name ?? playlistDetails?.meta_title,
                                        playlistDetails?.isActive
                                      )}
                                    </li>
                                  )
                                }}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    error={Boolean(errors?.[writingPageConfig?.playlist?.name])}
                                    label={getOptionalOrMandatoryLabel(
                                      formFieldsTranslation?.playlist,
                                      !writingPageConfig?.playlist?.rules?.required
                                    )}
                                  />
                                )}
                                onChange={(_, playlistId) => {
                                  onChange(playlistId)
                                }}
                              />
                            )}
                          />
                          {errors?.[writingPageConfig?.playlist?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors?.[writingPageConfig?.playlist?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.customCanonicalUrl?.visibility && (
                      <Grid item xs={12}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.customCanonicalUrl?.name}
                            control={control}
                            rules={writingPageConfig?.customCanonicalUrl?.rules}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.customCanonicalUrl,
                                  !writingPageConfig?.customCanonicalUrl?.rules?.required
                                )}
                                onChange={onChange}
                                error={Boolean(errors[writingPageConfig?.customCanonicalUrl?.name])}
                              />
                            )}
                          />
                          {errors[writingPageConfig?.customCanonicalUrl?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors[writingPageConfig?.customCanonicalUrl?.name].message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}


                    {writingPageConfig?.alternateUrl?.visibility && (
                      <Grid item xs={12}>
                        <FormControl fullWidth>
                          <Controller
                            name={writingPageConfig?.alternateUrl?.name}
                            control={control}
                            rules={writingPageConfig?.alternateUrl?.rules}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                value={value}
                                label={getOptionalOrMandatoryLabel(
                                  formFieldsTranslation?.alternateUrl,
                                  !writingPageConfig?.alternateUrl?.rules?.required
                                )}
                                onChange={onChange}
                                error={Boolean(errors[writingPageConfig?.alternateUrl?.name])}
                              />
                            )}
                          />
                          {errors[writingPageConfig?.alternateUrl?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors[writingPageConfig?.alternateUrl?.name].message}</FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {writingPageConfig?.extraAddedTags?.visibility && (
                      <Grid item xs={12}>
                        <Grid container spacing={5} justifyContent={'center'}>
                          {writingPageConfig?.extraAddedTags?.visibility && (
                            <Grid item xs={12}>
                              <Grid container>
                                <Grid item xs={12} display={'flex'} justifyContent={'end'}>
                                  <Button
                                    size='small'
                                    variant='contained'
                                    startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                                    onClick={onExtraTagsModalOpen}
                                  >
                                    {actionsTranslation?.addExtraTags}
                                  </Button>
                                </Grid>
                              </Grid>

                              <DraggableTagList
                                extraTags={extraTags}
                                onExtraTagsDragEnd={onExtraTagsDragEnd}
                                onExtraTagEdit={onExtraTagEdit}
                                onExtraTagDelete={onExtraTagDelete}
                                classes={classes}
                              />
                            </Grid>
                          )}
                        </Grid>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          }

          {(writingPageConfig?.seoFooter?.visibility) && (
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardHeader
                  title={
                    <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                      SEO Footer
                    </Typography>
                  }
                />
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <SeoFooter sourceId={writePageFormDetails?._id} completeSlug={''} type={SEO_FOOTER_TYPES.STORY} />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Actions */}
          {!locked() && hasAtleastOneAccess() && (
            <Grid item xs={12}>
              <Card sx={CardStyle}>
                <CardContent>
                  <Grid container spacing={5}>
                    {writingPageConfig?.actions?.saveAsDraft.visibility &&
                      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.saveAsDraft?.visibility && (
                        <Grid item xs={2}>
                          <Button
                            fullWidth
                            variant='contained'
                            type='button'
                            color='secondary'
                            onClick={() => {
                              setAction(STORY_ACTION.DRAFT)

                              handleSubmit(() => {
                                saveAsDraft()
                              })()
                            }}
                          >
                            {actionsTranslation?.saveAsDraft}
                          </Button>
                        </Grid>
                      )}
                    {writingPageConfig?.actions?.assign?.visibility &&
                      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.assign?.visibility && (
                        <Grid item xs={1.5}>
                          <Button
                            fullWidth
                            type='button'
                            color='info'
                            variant='contained'
                            onClick={() => {
                              setAction(STORY_ACTION.ASSIGN)
                              setAssignStoryModalVisibility(true)
                            }}
                          >
                            {actionsTranslation?.reassign}
                          </Button>
                        </Grid>
                      )}

                    {writingPageConfig?.actions?.save?.visibility &&
                      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.saveAndContinue?.visibility && (
                        <Grid item xs={2}>
                          <Button
                            fullWidth
                            variant='contained'
                            color='success'
                            onClick={() => {
                              setAction(STORY_ACTION.NEXT)
                              handleSubmit(nextPage)()
                            }}
                          >
                            {writingPageConfig?.actions?.save?.display(actionsTranslation)}
                          </Button>
                        </Grid>
                      )}

                    {(writePageFormDetails?._id?.length ?? 0) > 0 && writingPageConfig?.actions?.save?.visibility &&
                      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.saveAndContinue?.visibility &&
                      writePageFormDetails?.status === STORY_STATUS.PUBLISH && (
                        <Grid item xs={2}>
                          <Button
                            fullWidth
                            variant='contained'
                            color='warning'
                            onClick={() => {
                              setAction(STORY_ACTION.NEXT)
                              handleSubmit(quickPublishStoryDetails)()
                            }}
                          >
                            Quick Publish
                          </Button>
                        </Grid>
                      )}

                    {formFieldChanged && (
                      <Grid item xs={2}>
                        <Button
                          fullWidth
                          variant='outlined'
                          color='secondary'
                          onClick={() => {
                            resetLocallyStoredFormDetails()
                          }}
                        >
                          Reset
                        </Button>
                      </Grid>
                    )}

                    {formFieldChanged && (
                      <Grid item xs={4}>
                        <Typography variant='h6' color='error'>
                          *You have a few unsaved changes.
                        </Typography>
                      </Grid>
                    )}

                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </form >

      {/* ****************************** Modal Section ****************************** */}
      <PinStoryModal
        open={addStoryType}
        handlePinStoryModalClose={onAddStoryModalClose}
        handlePinStoriesModalUpload={pickedStoriesModalHandler}
        filteredStories={pickedStories?.[addStoryType?.key]}
        storyType={'ALL'}
        action='pin'
      />

      <PinStoryModal
        open={openPinStoryModal}
        handlePinStoryModalClose={onMustWatchVideoModalClose}
        handlePinStoriesModalUpload={onMustWatchVideoModalUpload}
        filteredStories={mustWatchVideoDetails}
        storyType={STORY_TYPE.VIDEO.value}
        maxSelectableRows={1}
        action='pin'
      />

      <MediaModal
        mode={imageGalleryModalType}
        handleClose={onImageGalleryModalClose}
        pickedMedia={pickedGalleryMedia}
        setPickedMedia={setPickedGalleryMedia}
        handleUpload={onImageGalleryUpload}
      />

      {/* Live blog & Deep focus */}
      <UpsertDescriptionModal
        mode={mode}
        watch={watch}
        type={descriptionType}
        keywordDensities={keywordDensities}
        setKeywordDensities={setKeywordDensities}
        calculateKeywordDensities={calculateKeywordDensities}
        handleClose={onDescripitionModalClose}
        descriptionDetails={descriptionDetails}
        setDescriptionDetails={setDescriptionDetails}
        selectedDescriptionDetails={selectedDescriptionDetails}
      />

      <UpsertAISummaryModal
        open={aiSummaryModalVisibility}
        mode={mode}
        handleClose={onAiSummaryModalClose}
        aiSummaryDetails={aiSummaryDetails}
        setAiSummaryDetails={setAiSummaryDetails}
        selectedAiSummary={selectedAiSummary}
      />

      <AISummaryModal
        open={aiSummaryModal}
        handleClose={() => {
          setAiSummaryModal(false)
          onAiSummaryModalClose()
        }}
        aiSummaryDetails={aiSummaryDetails}
        setAiSummaryDetails={setAiSummaryDetails}
        selectedAiSummary={selectedAiSummary}
        storyWritingTranslation={storyWritingTranslation}
        aiSummaryModalVisibility={aiSummaryModalVisibility}
        setAiSummaryModalVisibility={setAiSummaryModalVisibility}
        mode={mode}
        setMode={setMode}
        onAiSummaryModalClose={onAiSummaryModalClose}
        onDragEndAiSummaryList={onDragEndAiSummaryList}
        performGenerateAiSummary={performGenerateAiSummary}
        classes={classes}
        loading={loading}
        nextPageSaveAndContinue={() => {
          setAction(STORY_ACTION.NEXT)
          handleSubmit(nextPage)()
        }}
        onAiSummaryDetailEdit={onAiSummaryDetailEdit}
        onAiSummaryDetailDelete={onAiSummaryDetailDelete}
      />

      <UpsertInshortModal
        open={inshortModalVisibility}
        mode={mode}
        handleClose={onInshortModalClose}
        inshortDetails={inshortDetails}
        setInshortDetails={setInshortDetails}
        selectedInshort={selectedInshort}
      />

      <UpsertQuestionnaireFaqModal
        open={questionnaireFaqModalVisibility}
        mode={mode}
        handleClose={onQuestionnaireFaqModalClose}
        questionnaireFaqDetails={questionnaireFaqDetails}
        setQuestionnaireFaqDetails={setQuestionnaireFaqDetails}
        selectedQuestionnaireFaq={selectedQuestionnaireFaq}
      />

      {/* Extra Tags (SEO Footer) */}
      <UpsertExtraTagsModal
        open={extraTagsModalVisibility}
        mode={mode}
        handleClose={onExtraTagsModalClose}
        extraTags={extraTags}
        setExtraTags={setExtraTags}
        selectedExtraTag={selectedExtraTag}
      />

      {/* Deep focus - Add title and image */}
      <UpsertMediaItemsModal
        open={mediaItemsModalVisibility}
        mode={mode}
        handleClose={onMediaItemsModalClose}
        details={mediaItems}
        setDetails={setMediaItems}
        selectedDetails={selectedMediaItem}
      />

      {/* Assign to dialog */}
      <RepublicDialog
        title={'Assign To'}
        open={assignStoryModalVisibility}
        positiveLabel='Assign'
        handlePositive={performAssignStory}
        positiveProperties={{ disabled: !selectedAssigneeInfo.id }
        }
        handleNegative={() => {
          setAssignStoryModalVisibility(false)
          setSelectedAssigneeInfo({
            id: '',
            comment: ''
          })
        }}
        handleClose={() => {
          setAssignStoryModalVisibility(false)
          setSelectedAssigneeInfo({
            id: '',
            comment: ''
          })
        }}
        description={
          <Grid container spacing={5} pt={1} >
            <Grid item xs={12}>
              <FormControl>
                <FormLabel>Select Purpose :</FormLabel>
                <RadioGroup
                  value={assignAction}
                  onChange={(event) => {
                    setAssignAction(event.target.value)
                  }}
                  style={{ display: 'flex', flexDirection: 'row' }}
                >
                  {
                    Object.values(storyAssignActions(writePageFormDetails?.status))?.map((eachItem, index) => {

                      return <FormControlLabel
                        key={index}
                        disabled={eachItem?.disabled}
                        value={eachItem?.value}
                        style={{ cursor: eachItem?.disabled ? 'not-allowed' : 'pointer' }}
                        control={<Radio />}
                        label={eachItem?.display}
                      />
                    })
                  }
                </RadioGroup>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <SelectUser
                userList={userListResponse}
                value={selectedAssigneeInfo.id}
                errors={errors}
                label={getOptionalOrMandatoryLabel(`Select Assignee`, false)}
                onChangeHandler={selectedUserId => {
                  setSelectedAssigneeInfo(prevState => ({ ...prevState, id: selectedUserId }))
                }}
                roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <TextField
                  value={selectedAssigneeInfo.comment}
                  multiline
                  rows={4}
                  label={'Comment'}
                  onChange={event => {
                    setSelectedAssigneeInfo(prevState => ({ ...prevState, comment: event.target.value }))
                  }}
                />
              </FormControl>
            </Grid>
          </Grid >
        }
      />

      <GenerateStoryModal
        loading={loading}
        open={isNonEmptyObject(aiGeneratedStoryResponse)}
        fields={aiGeneratedStoryResponse}
        onClose={() => {
          setAIGeneratedStoryResponse({})
        }}
        applyChanges={() => {
          setWritePageFormDetails(prevState => {
            const formDetails = { ...prevState }

            return {
              ...formDetails,
              description: aiGeneratedStoryResponse?.description,
              keywords: Array.isArray(aiGeneratedStoryResponse?.keywords) ? aiGeneratedStoryResponse.keywords.join(',') : aiGeneratedStoryResponse.keywords,
              longHeadline: aiGeneratedStoryResponse?.long_heading,
              midHeadline: aiGeneratedStoryResponse?.mid_heading,
              shortHeadline: aiGeneratedStoryResponse?.small_heading,
              summary: aiGeneratedStoryResponse?.summary
            }
          })
        }}
        regenerate={() => {
          generateStoryByAI()
        }}
      />

      <RepublicSnackBar open={errorMsg} message={errorMsg} severity={'error'} handleClose={handleCloseErrorMsg} />
      <RepublicSpinner open={!writingPageConfig || loading} />

      <RepublicDialog
        open={confirmBackDate}
        title="Confirmation"
        description="Are you sure you want to publish this news in back date?"
        positiveLabel="Yes"
        negativeLabel="No"
        handlePositive={() => {
          setShowBackDate(true)
          setConfirmBackDate(false)
        }}
        handleNegative={() => {
          setConfirmBackDate(false)
        }}
        handleClose={() => {
          setConfirmBackDate(false)
        }}
      />

      {/* IN-Progress */}
      <SeoChecker storyId={writePageFormDetails?._id} seoCheckerMode={seoCheckerMode} setSeoCheckerMode={setSeoCheckerMode} seoCheckerModeType={seoCheckerModeType} setSeoCheckerModeType={setSeoCheckerModeType} />
    </>
  )
}


export default StoryWrite
