import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  TextField,
  Typography
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Controller } from 'react-hook-form'
import SelectCategory from 'src/components/common/selectCategory'
import { generateAspectRatioImageURL, setTypographyLineLimit } from 'src/utils'
import { DEFAULT_IMAGE_STYLE, HEADING_STYLE, IMAGE_ASPECT_RATIO } from 'src/utils/Constants'
import PinPlaylistModal from './modal'
import CommonFields from '../commonFields'
import usePinPlaylistWidgetModal from './usePinPlaylistWidgetModal'

const PinPlaylistWidgetModal = props => {
  const { open, mode, pinPlaylistDetails } = props

  const {
    control,
    errors,
    handleSubmit,
    reset,
    watch,
    onSubmit,
    getValues,

    setSelectedCategories,

    handleWidgetModalClose,

    pinModalVisibility,

    handlePinPlaylistModalOpen,
    handlePinPlaylistModalUpload,
    handlePinPlaylistModalClose,

    filteredPlaylist,

    removePinnedPlaylistHandler,

    formFields,

    pinPlaylistTranslation
  } = usePinPlaylistWidgetModal(props)

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${pinPlaylistTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(pinPlaylistDetails?.title)}`}
            {!(pinPlaylistDetails?.widgetType?.pinPlaylistSectionVisibility === false) && (
              <>
                <Button
                  disabled={filteredPlaylist?.selected?.length >= watch(formFields.maxStories.name)}
                  onClick={handlePinPlaylistModalOpen}
                  variant='contained'
                >
                  {pinPlaylistTranslation?.action?.pin}
                </Button>
                {filteredPlaylist?.selected?.length >= watch(formFields.maxStories.name) && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {pinPlaylistTranslation?.message?.maxLimitReached}
                  </FormHelperText>
                )}
              </>
            )}
          </Stack>
          <IconButton
            size='small'
            onClick={handleWidgetModalClose}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <Grid container>
              <Grid item xs={12}>
                <Card>
                  <CardHeader
                    title={<Typography sx={HEADING_STYLE}>{pinPlaylistTranslation?.section?.sectionInfo}</Typography>}
                  />
                  <CardContent>
                    <Grid container spacing={5}>
                      <CommonFields
                        control={control}
                        errors={errors}
                        formFields={formFields}
                        visibility={pinPlaylistDetails}
                      />
                      {formFields.maxStories.visibility && (
                        <Grid item xs={6}>
                          <FormControl fullWidth>
                            <Controller
                              name={formFields.maxStories.name}
                              control={control}
                              rules={formFields.maxStories.rules}
                              render={({ field: { value, onChange } }) => (
                                <TextField
                                  disabled={formFields.maxStories.disabled}
                                  value={value}
                                  homepageWidgetListResponse
                                  type='number'
                                  label={formFields.maxStories.display}
                                  onChange={onChange}
                                  error={Boolean(errors[formFields.maxStories.name])}
                                />
                              )}
                            />
                            {errors[formFields.maxStories.name] && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors[formFields.maxStories.name]?.message}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>
                      )}
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12}>
                <Card>
                  <CardHeader
                    title={
                      <Typography sx={HEADING_STYLE}>{pinPlaylistTranslation?.section?.recencyPreferences}</Typography>
                    }
                  />
                  <CardContent>
                    <SelectCategory
                      categoryFieldConfig={formFields.categories.config}
                      setSelectedCategories={setSelectedCategories}
                      control={control}
                      watch={watch}
                      errors={errors}
                      reset={reset}
                      handleSubmit={handleSubmit}
                    />
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </form>

          {!(pinPlaylistDetails?.widgetType?.pinPlaylistSectionVisibility === false) && (
            <>
              <Divider sx={{ py: 5 }}>
                <Chip label={pinPlaylistTranslation?.section?.pinPlaylist} />
              </Divider>

              <Grid container display={'flex'} justifyContent={'center'}>
                {filteredPlaylist === undefined ? (
                  <Box sx={{ width: '100%' }}>
                    <LinearProgress />
                  </Box>
                ) : filteredPlaylist?.selected?.length ? (
                  filteredPlaylist?.selected?.map((eachPlaylist, index) => {
                    return (
                      <Grid xs={4} item key={eachPlaylist?._id} p={2}>
                        <Card>
                          <CardHeader
                            title={`${index + 1}/${filteredPlaylist?.selected?.length}`}
                            action={
                              <IconButton
                                size='small'
                                onClick={() => {
                                  removePinnedPlaylistHandler(eachPlaylist?._id)
                                }}
                              >
                                <Icon icon='mdi:close' />
                              </IconButton>
                            }
                          ></CardHeader>
                          <CardContent>
                            <Grid container direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                              <Grid xs={8} item>
                                <Typography sx={setTypographyLineLimit()} variant='body1'>
                                  {eachPlaylist?.name}
                                </Typography>
                              </Grid>
                              <Grid xs={4} item>
                                <img
                                  alt={eachPlaylist?.image?.alt ?? 'playlistThumbnail'}
                                  style={DEFAULT_IMAGE_STYLE.square}
                                  src={generateAspectRatioImageURL(eachPlaylist?.image, IMAGE_ASPECT_RATIO['1_1'].key)}
                                />
                              </Grid>
                            </Grid>
                          </CardContent>
                        </Card>
                      </Grid>
                    )
                  })
                ) : (
                  <Typography variant='h6' display={'flex'} justifyContent={'center'} pt={10}>
                    {pinPlaylistTranslation?.message?.noDataFound}
                  </Typography>
                )}
              </Grid>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
            {pinPlaylistTranslation?.action?.[mode?.key]}
          </Button>
        </DialogActions>
      </Dialog>

      <PinPlaylistModal
        open={pinModalVisibility}
        handlePinModalClose={handlePinPlaylistModalClose}
        handlePinModalUpload={handlePinPlaylistModalUpload}
        filteredPlaylist={filteredPlaylist}
        maxSelectableRows={getValues(formFields.maxStories.name) - filteredPlaylist?.selected?.length}
      />
    </>
  )
}

export default PinPlaylistWidgetModal
