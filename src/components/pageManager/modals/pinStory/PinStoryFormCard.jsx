import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import SelectCategory from 'src/components/common/selectCategory'
import { Controller } from 'react-hook-form'
import { generateAspectRatioImageURL, isNonEmptyArray, setTypographyLineLimit } from 'src/utils'
import {
  BORDER_RADIUS,
  DEFAULT_IMAGE_STYLE,
  HEADING_STYLE,
  IMAGE_ASPECT_RATIO,
  REPUBLIC_LOGO_PATH,
  WIDGET_TYPE
} from 'src/utils/Constants'
import CommonFields from '../commonFields'
import { GridContextProvider, GridDropZone, GridItem } from 'react-grid-dnd'
import RSelectField from 'src/components/common/input/RSelectField'
import { useAuth } from 'src/hooks/useAuth'

const PinStoryFormCard = props => {
  const {
    tags,

    pinStoryDetails,
    control,
    errors,
    handleSubmit,
    reset,
    setSelectedCategories,
    watch,

    removePinnedStoriesHandler,

    filteredStories,

    formFields,

    dragAndDropHandler,

    translation
  } = props

  return (
    <>
      <form noValidate>
        <Grid container spacing={5}>
          {formFields?.commonTemplate?.visibility && (
            <Grid item xs={12}>
              <Card>
                <CardHeader
                  title={<Typography sx={HEADING_STYLE}>{translation?.section?.sectionInfo}</Typography>}
                ></CardHeader>
                <CardContent>
                  <Grid container spacing={5}>
                    {formFields?.commonTemplate?.visibility && pinStoryDetails && (
                      <CommonFields
                        control={control}
                        errors={errors}
                        formFields={formFields}
                        visibility={pinStoryDetails}
                      />
                    )}

                    {formFields?.maxStories?.visibility && (
                      <Grid item xs={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={formFields?.maxStories?.name}
                            control={control}
                            rules={formFields?.maxStories?.rules}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                disabled={formFields?.maxStories?.disabled}
                                value={value}
                                homepageWidgetListResponse
                                type='number'
                                label={formFields?.maxStories?.display}
                                onChange={onChange}
                                error={Boolean(errors[formFields?.maxStories?.name])}
                                onInput={e => {
                                  e.target.value = Math.max(0, parseInt(e.target.value)).toString()
                                }}
                              />
                            )}
                          />
                          {errors[formFields?.maxStories?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors[formFields?.maxStories?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {formFields?.position?.visibility && pinStoryDetails?.parentWidgetType == WIDGET_TYPE.PIN_WIDGET && (
                      <Grid item xs={6}>
                        <FormControl fullWidth>
                          <Controller
                            name={formFields?.position?.name}
                            control={control}
                            rules={formFields?.position?.rules}
                            render={({ field: { value, onChange } }) => (
                              <TextField
                                disabled={formFields?.position?.disabled}
                                value={value}
                                homepageWidgetListResponse
                                type='number'
                                label={formFields?.position?.display}
                                onChange={onChange}
                                error={Boolean(errors[formFields?.position?.name])}
                                onInput={e => {
                                  e.target.value = Math.max(0, parseInt(e.target.value)).toString()
                                }}
                              />
                            )}
                          />
                          {errors[formFields?.position?.name] && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors[formFields?.position?.name]?.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}

                    {formFields?.loadMore?.visibility && (
                      <Grid item xs={6}>
                        <RSelectField
                          name={formFields?.loadMore?.name}
                          label={formFields?.loadMore?.display}
                          control={control}
                          rules={formFields?.loadMore?.rules}
                          error={!!errors.loadMore}
                          errorMessage={errors.loadMore?.message}
                          options={[
                            { value: false, display: 'Disable' },
                            { value: true, display: 'Enable' }
                          ].map(item => ({ value: item.value, label: item.display }))}
                        />
                      </Grid>
                    )}


                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          {(formFields?.categories?.visibility ||
            formFields?.tags?.visibility ||
            formFields?.maxStories?.visibility) && (
              <Grid item xs={12}>
                <Card>
                  <CardHeader
                    title={<Typography sx={HEADING_STYLE}>{translation?.section?.recencyPreferences}</Typography>}
                  />
                  <CardContent>
                    <Grid container spacing={5}>
                      {formFields?.tags?.name && formFields?.tags?.visibility && (
                        <Grid item xs={6}>
                          <FormControl fullWidth>
                            <InputLabel error={Boolean(errors.status)}>{formFields?.tags?.display}</InputLabel>
                            <Controller
                              name={formFields?.tags?.name}
                              control={control}
                              rules={formFields?.tags?.rules}
                              render={({ field: { value, onChange } }) => (
                                <Select
                                  multiple
                                  disabled={formFields?.tags?.disabled}
                                  label={formFields?.tags?.display}
                                  value={value}
                                  onChange={onChange}
                                  error={Boolean(errors[formFields?.tags?.name])}
                                >
                                  {isNonEmptyArray(tags) ? (
                                    tags?.map(option => {
                                      return (
                                        <MenuItem key={option._id} value={option._id}>
                                          {option.name}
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
                            {errors[formFields?.tags?.name] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[formFields?.tags?.name].message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )}

                      {formFields?.recencyStoryType?.name && formFields?.recencyStoryType?.visibility && (
                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth>
                            <InputLabel error={Boolean(errors.status)}>{formFields.recencyStoryType.display}</InputLabel>
                            <Controller
                              name={formFields.recencyStoryType.name}
                              control={control}
                              rules={formFields.recencyStoryType.rules}
                              render={({ field: { value, onChange } }) => (
                                <Select
                                  disabled={formFields.recencyStoryType.disabled}
                                  label={formFields.recencyStoryType.display}
                                  value={value}
                                  onChange={onChange}
                                  error={Boolean(errors[formFields.recencyStoryType.name])}
                                >
                                  {/* TODO Need to add this into story type const  */}
                                  <MenuItem label={'All types of story'} value={'ALL'}>
                                    {'All types of story'}
                                  </MenuItem>
                                  {isNonEmptyArray(formFields?.recencyStoryType?.options) ? (
                                    formFields?.recencyStoryType?.options?.map((option, index) => {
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
                            {errors[formFields.recencyStoryType.name] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[formFields.recencyStoryType.name].message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )}

                      {formFields?.categories?.visibility && (
                        <Grid item xs={12}>
                          <SelectCategory
                            categoryFieldConfig={formFields?.categories?.config}
                            setSelectedCategories={setSelectedCategories}
                            control={control}
                            watch={watch}
                            errors={errors}
                            reset={reset}
                            handleSubmit={handleSubmit}
                          />
                        </Grid>
                      )}
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            )}
        </Grid>
      </form>
      {!(pinStoryDetails?.widgetType?.pinStorySectionVisibility === false) && (
        <>
          <Divider sx={{ py: 5 }}>
            <Chip label={translation?.section?.pin} />
          </Divider>
          <Grid container display={'flex'} justifyContent={'center'}>
            <Grid item xs={12} p={2}>
              {filteredStories === undefined ? (
                <Box sx={{ width: '100%' }}>
                  <LinearProgress />
                </Box>
              ) : filteredStories?.selected?.length ? (
                <GridContextProvider onChange={dragAndDropHandler}>
                  <GridDropZone
                    id='selected'
                    boxesPerRow={4}
                    rowHeight={250}
                    style={{ height: 250 * Math.ceil(filteredStories?.selected.length / 4) }}
                  >
                    {filteredStories?.selected?.map((eachStory, index) => {
                      return (
                        <GridItem key={eachStory?._id ?? eachStory?.id}>
                          <div className='grid-item'>
                            <Card>
                              <CardHeader
                                title={`${index + 1}/${filteredStories?.selected?.length}`}
                                action={
                                  <IconButton
                                    size='small'
                                    onClick={() => {
                                      removePinnedStoriesHandler(eachStory?._id ?? eachStory?.id)
                                    }}
                                  >
                                    <Icon icon='mdi:close' />
                                  </IconButton>
                                }
                              />
                              <CardContent>
                                <Grid
                                  container
                                  direction={'row'}
                                  justifyContent={'space-between'}
                                  alignItems={'center'}
                                >
                                  <Grid xs={8} item>
                                    <Typography sx={setTypographyLineLimit()} variant='body1'>
                                      {eachStory?.mid_heading || eachStory?.small_heading || eachStory?.long_heading || eachStory?.story_line || 'No headline assigned'}
                                    </Typography>
                                  </Grid>
                                  <Grid xs={4} item>
                                    <img
                                      alt={'storyLogo'}
                                      style={{
                                        ...DEFAULT_IMAGE_STYLE.square,
                                        ...{ borderRadius: BORDER_RADIUS, userSelect: 'none', pointerEvents: 'none' }
                                      }}
                                      src={
                                        eachStory?.image || eachStory?.images
                                          ? generateAspectRatioImageURL(
                                            eachStory?.image ?? eachStory?.images,
                                            IMAGE_ASPECT_RATIO['1_1'].key
                                          )
                                          : REPUBLIC_LOGO_PATH
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              </CardContent>
                            </Card>
                          </div>
                        </GridItem>
                      )
                    })}
                  </GridDropZone>
                </GridContextProvider>
              ) : (
                <Typography variant='h6' display={'flex'} justifyContent={'center'} pt={10}>
                  {translation?.message?.noDataFound}
                </Typography>
              )}
            </Grid>
          </Grid>
        </>
      )}
    </>
  )
}

export default PinStoryFormCard
