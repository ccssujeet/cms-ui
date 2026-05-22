import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormHelperText,
  IconButton,
  LinearProgress,
  Stack
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import { MediaModal } from 'src/components/writingStory/media/mediaModal'
import PinStoryModal from './modal'
import { usePinStoryWidgetModal } from './usePinStoryWidgetModal'
import _ from 'lodash'
import PinStoryFormCard from './PinStoryFormCard'
import { STORY_ACTION } from 'src/components/writingStory/utils'

const PinStoryWidgetModal = props => {
  const { open, mode, pinStoryDetails } = props

  const {
    loading,

    tags,

    control,
    errors,
    handleSubmit,
    reset,
    setSelectedCategories,
    onSubmit,
    watch,
    getValues,

    pinStoryModalVisibility,

    handlePinStoriesModalUpload,
    handlePinStoriesModalOpen,
    handlePinStoriesModalClose,

    removePinnedStoriesHandler,

    filteredStories,

    handleWidgetModalClose,

    mediaModalType,
    setMediaModalType,

    pickedMedia,
    setPickedMedia,

    formFields,

    selectedStoryType,
    shouldPinStories,

    dragAndDropHandler,

    translation
  } = usePinStoryWidgetModal(props)

  const selectedPinWidgetTranslation = translation?.[pinStoryDetails?.widgetType?.type]

  return (
    <>
      <Dialog open={open} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Stack direction={'row'} gap={5}>
            {`${selectedPinWidgetTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(pinStoryDetails?.title)}`}
            {/* {!(pinStoryDetails?.widgetType?.pinStorySectionVisibility === false) && filteredStories && (
              <>
                <Button
                  disabled={!shouldPinStories || !selectedStoryType}
                  onClick={handlePinStoriesModalOpen}
                  variant='contained'
                >
                  {selectedPinWidgetTranslation?.action?.pin}
                </Button>
                {!shouldPinStories && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {selectedPinWidgetTranslation?.message?.maxLimitReached}
                  </FormHelperText>
                )}
                {shouldPinStories && !selectedStoryType && (
                  <FormHelperText sx={{ color: 'error.main' }}>{'Select story type'}</FormHelperText>
                )}
              </>
            )} */}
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
          {props && (
            <PinStoryFormCard
              {...props}
              tags={tags}
              control={control}
              errors={errors}
              handleSubmit={handleSubmit}
              reset={reset}
              setSelectedCategories={setSelectedCategories}
              watch={watch}
              removePinnedStoriesHandler={removePinnedStoriesHandler}
              filteredStories={filteredStories}
              formFields={formFields}
              dragAndDropHandler={dragAndDropHandler}
              translation={selectedPinWidgetTranslation}
            />
          )}
          {loading && (
            <Box sx={{ width: '100%' }}>
              <LinearProgress />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            disabled={loading}
            onClick={handleSubmit(onSubmit)}
            type='submit'
            color={'secondary'}
            variant='contained'
            sx={{ mt: 5 }}
          >
            {selectedPinWidgetTranslation?.action?.[mode?.key]}
          </Button>
        </DialogActions>
      </Dialog>

      <PinStoryModal
        open={pinStoryModalVisibility}
        handlePinStoryModalClose={handlePinStoriesModalClose}
        handlePinStoriesModalUpload={handlePinStoriesModalUpload}
        filteredStories={filteredStories}
        storyType={pinStoryDetails?.storyType ?? selectedStoryType}
        maxSelectableRows={getValues(formFields?.maxStories?.name) - filteredStories?.selected?.length}
        action={STORY_ACTION.LIVE_STORIES.secoundaryValue}
      />

      <MediaModal
        mode={mediaModalType}
        handleClose={() => {
          setMediaModalType(false)
        }}
        handleUpload={() => {
          setMediaModalType(false)
        }}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />
    </>
  )
}

export default PinStoryWidgetModal
