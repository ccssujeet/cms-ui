import {
  Box,
  Button,
  Card,
  CardActions,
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
  Stack,
  TextField,
  Typography
} from '@mui/material'
import { Controller } from 'react-hook-form'
import SelectCategory from 'src/components/common/selectCategory'
import Icon from 'src/@core/components/icon'

import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import usePlayListUpsert from './usePlayListUpsertModal'
import { playlistformFields } from './Constants'
import { generateAspectRatioImageURL, generateSlug, getFullImageUrl } from 'src/utils'
import PinStoryModal from 'src/components/pageManager/modals/pinStory/modal'
import { SAVE_MODE, STORY_TYPE } from 'src/utils/Constants'
import RepublicTagsInput from 'src/components/common/republicTagsInput'
import CardWithImage from 'src/components/common/republicLayouts/CardWithImage'
import { STORY_ACTION } from 'src/components/writingStory/utils'

const PlayListUpsertModal = props => {
  const { mode } = props

  const {
    control,
    errors,

    handleSubmit,
    reset,
    watch,
    onSubmit,
    setValue,

    setCategories,
    mediaModalType,
    setMediaModalType,

    handlePinStoriesModalClose,
    handlePinStoriesModalUpload,
    handlePinStoriesModalOpen,

    handleMediaModalClose,
    handleImageUpload,

    filteredStories,
    removePinnedStoriesHandler,

    closeUpsertModalHandler,

    pickedMedia,
    setPickedMedia,

    pinStoryModalVisibility,

    commonEntitiesTranslation,
    playlistTranslation
  } = usePlayListUpsert(props)

  const formFieldsTranslation = playlistTranslation?.formFields
  const actionsTranslation = playlistTranslation?.action
  const sectionTranslation = playlistTranslation?.section
  const upsertTranslation = playlistTranslation?.upsert

  return (
    <>
      <Dialog open={mode !== undefined} maxWidth='lg' fullWidth onClose={closeUpsertModalHandler}>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {upsertTranslation?.[mode?.key]?.title}
            <Button onClick={handlePinStoriesModalOpen} variant='contained'>
              {commonEntitiesTranslation?.pinStories?.title}
            </Button>
          </Stack>
          <IconButton
            size='small'
            onClick={closeUpsertModalHandler}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <CardContent>
            <form noValidate>
              <Grid container spacing={5}>
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={playlistformFields.playlist_name.name}
                      control={control}
                      rules={playlistformFields.playlist_name.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          label={formFieldsTranslation?.name}
                          value={value}
                          onChange={(event) => {
                            if (mode === SAVE_MODE.CREATE) {
                              setValue(playlistformFields.slug.name, generateSlug(event.target.value))
                            }
                            onChange(event)
                          }}
                          error={Boolean(errors[playlistformFields.playlist_name.name])}
                        />
                      )}
                    />
                    {errors[playlistformFields.playlist_name.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[playlistformFields.playlist_name.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={playlistformFields.slug.name}
                      control={control}
                      rules={playlistformFields.slug.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          disabled={mode?.type === SAVE_MODE.UPDATE?.type}
                          label={formFieldsTranslation?.slug}
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors[playlistformFields.slug.name])}
                        />
                      )}
                    />
                    {errors[playlistformFields.slug.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[playlistformFields.slug.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                {playlistformFields.categories.visibility && (
                  <Grid item xs={12}>
                    <SelectCategory
                      setSelectedCategories={setCategories}
                      watch={watch}
                      control={control}
                      errors={errors}
                      reset={reset}
                      handleSubmit={handleSubmit}
                      categoryFieldConfig={playlistformFields.categories.config}
                    />
                  </Grid>
                )}

                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={playlistformFields.meta_title.name}
                      control={control}
                      rules={playlistformFields.meta_title.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          label={formFieldsTranslation?.metaTitle}
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors[playlistformFields.meta_title.name])}
                        />
                      )}
                    />
                    {errors[playlistformFields.meta_title.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[playlistformFields.meta_title.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <Controller
                      name={playlistformFields.meta_desc.name}
                      control={control}
                      rules={playlistformFields.meta_desc.rules}
                      render={({ field: { value, onChange } }) => (
                        <TextField
                          label={formFieldsTranslation?.metaDescription}
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors[playlistformFields.meta_desc.name])}
                        />
                      )}
                    />
                    {errors[playlistformFields.meta_desc.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[playlistformFields.meta_desc.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={playlistformFields.meta_key.name}
                      control={control}
                      rules={playlistformFields.meta_key.rules}
                      render={({ field: { value, onChange } }) => (
                        <RepublicTagsInput
                          name={playlistformFields.meta_key.name}
                          value={value}
                          onChange={onChange}
                          error={Boolean(errors.meta_key)}
                        />
                      )}
                    />
                    {errors[playlistformFields.meta_key.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[playlistformFields.meta_key.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={3}>
                  <FormControl sx={{ height: '95%' }} fullWidth>
                    <Controller
                      name={playlistformFields.image.name}
                      control={control}
                      rules={playlistformFields.image.rules}
                      render={() => (
                        <Button
                          sx={{ borderRadius: '7px' }}
                          component='label'
                          color='primary'
                          variant='outlined'
                          onClick={() => {
                            setMediaModalType(MediaModalModeType.IMAGE)
                          }}
                        >
                          {actionsTranslation?.uploadThumbnailImage}
                        </Button>
                      )}
                    />
                    {errors[`${playlistformFields.image.name}`] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[playlistformFields.image.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={3}>
                  {pickedMedia?.image?.filePath && (
                    <img
                      alt={'img'}
                      style={{
                        width: '100%',
                        aspectRatio: '16/9',
                        objectFit: 'cover',
                        objectPosition: '50% 50%'
                      }}
                      src={getFullImageUrl(pickedMedia?.image?.filePath)}
                    />
                  )}
                </Grid>
              </Grid>
            </form>
            <Divider sx={{ py: 5 }}>
              <Chip label={sectionTranslation?.playlistVideos} />
            </Divider>
            <Box style={{ maxHeight: '100vh', overflow: 'auto' }}>
              <Grid container>
                {filteredStories?.selected?.length ? (
                  filteredStories.selected.map((eachStory, index) => (
                    <Grid key={eachStory?._id || index} item xs={6}>
                      <CardWithImage
                        title={eachStory?.mid_heading || eachStory?.small_heading || eachStory?.long_heading || eachStory?.story_line || 'No headline assigned'}
                        imgSrc={generateAspectRatioImageURL(eachStory?.images)}
                        onCloseHandler={() => {
                          removePinnedStoriesHandler(eachStory?._id)
                        }}
                      />
                    </Grid>
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant='h6' align='center' p={10}>
                      No story found, please pin stories
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          </CardContent>

          <MediaModal
            mode={mediaModalType}
            handleClose={handleMediaModalClose}
            handleUpload={handleImageUpload}
            pickedMedia={pickedMedia}
            setPickedMedia={setPickedMedia}
          />

          <PinStoryModal
            open={pinStoryModalVisibility}
            handlePinStoryModalClose={handlePinStoriesModalClose}
            handlePinStoriesModalUpload={handlePinStoriesModalUpload}
            filteredStories={filteredStories}
            storyType={STORY_TYPE.VIDEO.value}
            action={STORY_ACTION.LIVE_STORIES.secoundaryValue}
          />
        </DialogContent>
        <DialogActions>
          <Grid container justifyContent={'end'} mt={5}>
            <Grid item xs={2}>
              <Button fullWidth variant='contained' onClick={handleSubmit(onSubmit)}>
                {actionsTranslation?.[mode?.key]}
              </Button>
            </Grid>
          </Grid>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default PlayListUpsertModal
