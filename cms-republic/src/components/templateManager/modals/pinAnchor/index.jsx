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
import usePinAnchorWidgetModal from './usePinAnchorWidgetModal'
import { Controller } from 'react-hook-form'
import SelectCategory from 'src/components/common/selectCategory'
import { generateAspectRatioImageURL, setTypographyLineLimit } from 'src/utils'
import { BORDER_RADIUS, DEFAULT_IMAGE_STYLE, IMAGE_ASPECT_RATIO, REPUBLIC_LOGO_PATH } from 'src/utils/Constants'
import PinAnchorModal from './modal'
import CommonFields from '../commonFields'

const PinAnchorWidgetModal = props => {
  const { open, mode, pinAnchorDetails } = props

  const {
    control,
    errors,
    handleSubmit,
    reset,
    setSelectedCategories,
    onSubmit,
    watch,
    getValues,

    handleWidgetModalClose,

    filteredAnchor,

    handlePinAnchorModalOpen,
    handlePinAnchorModalUpload,
    handlePinAnchorModalClose,

    removePinnedAnchorHandler,

    pinAnchorModalVisibility,

    formFields,

    pinAnchorTranslation
  } = usePinAnchorWidgetModal(props)

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${pinAnchorTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(pinAnchorDetails?.title)}`}
            {!(pinAnchorDetails?.widgetType?.pinAnchorSectionVisibility === false) && (
              <>
                <Button
                  disabled={filteredAnchor?.selected?.length >= watch(formFields.maxStories.name)}
                  onClick={handlePinAnchorModalOpen}
                  variant='contained'
                >
                  {pinAnchorTranslation?.title}
                </Button>
                {filteredAnchor?.selected?.length >= watch(formFields.maxStories.name) && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {pinAnchorTranslation?.message?.maxLimitReached}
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
          <Card>
            <CardContent>
              <form noValidate>
                <Grid container spacing={5}>
                  <CommonFields
                    control={control}
                    errors={errors}
                    formFields={formFields}
                    visibility={pinAnchorDetails}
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

                  <Grid item xs={12}>
                    <SelectCategory
                      categoryFieldConfig={formFields.categories.config}
                      setSelectedCategories={setSelectedCategories}
                      control={control}
                      watch={watch}
                      errors={errors}
                      reset={reset}
                      handleSubmit={handleSubmit}
                    />
                  </Grid>
                </Grid>
              </form>

              {!(pinAnchorDetails?.widgetType?.pinAnchorSectionVisibility === false) && (
                <>
                  <Divider sx={{ py: 5 }}>
                    <Chip label={pinAnchorTranslation?.section?.pinAnchor} />
                  </Divider>
                  <Grid container display={'flex'} justifyContent={'center'}>
                    {filteredAnchor === undefined ? (
                      <Box sx={{ width: '100%' }}>
                        <LinearProgress />
                      </Box>
                    ) : filteredAnchor?.selected?.length ? (
                      filteredAnchor?.selected?.map((anchor, index) => {
                        return (
                          <Grid xs={4} item key={anchor?._id} p={2}>
                            <Card>
                              <CardHeader
                                title={`${index + 1}/${filteredAnchor?.selected?.length}`}
                                action={
                                  <IconButton
                                    size='small'
                                    onClick={() => {
                                      removePinnedAnchorHandler(anchor?._id)
                                    }}
                                  >
                                    <Icon icon='mdi:close' />
                                  </IconButton>
                                }
                              ></CardHeader>
                              <CardContent>
                                <Grid
                                  container
                                  direction={'row'}
                                  justifyContent={'space-between'}
                                  alignItems={'center'}
                                >
                                  <Grid xs={8} item>
                                    <Typography sx={setTypographyLineLimit()} variant='body1'>
                                      {`${anchor?.firstName} ${anchor?.lastName}`}
                                    </Typography>
                                  </Grid>
                                  <Grid xs={4} item>
                                    <img
                                      alt={'AnchorsLogo'}
                                      style={{ ...DEFAULT_IMAGE_STYLE.square, ...{ borderRadius: BORDER_RADIUS } }}
                                      src={
                                        anchor?.image
                                          ? generateAspectRatioImageURL(anchor?.image, IMAGE_ASPECT_RATIO['1_1'].key)
                                          : REPUBLIC_LOGO_PATH
                                      }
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
                        {pinAnchorTranslation?.message?.noDataFound}
                      </Typography>
                    )}
                  </Grid>
                </>
              )}
            </CardContent>
          </Card>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
            {pinAnchorTranslation?.action?.[mode?.key]}
          </Button>
        </DialogActions>
      </Dialog>

      <PinAnchorModal
        open={pinAnchorModalVisibility}
        handlePinAnchorModalUpload={handlePinAnchorModalUpload}
        handlePinAnchorModalClose={handlePinAnchorModalClose}
        filteredAnchor={filteredAnchor}
        AnchorType={pinAnchorDetails?.storyType}
        maxSelectableRows={getValues(formFields.maxStories.name) - filteredAnchor?.selected?.length}
      />
    </>
  )
}

export default PinAnchorWidgetModal
