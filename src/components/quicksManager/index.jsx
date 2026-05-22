import { Box, Button, Card, CardContent, CardHeader, LinearProgress } from '@mui/material'
import useQuicksManager, { MAX_QUICKS_COUNT } from './useQuicksManager'
import BannerImageCard from '../common/republicLayouts/bannerImageCard'
import { generateAspectRatioImageURL, getLatestMaxStoriesCount, isNonEmptyArray } from 'src/utils'
import PinStoryModal from '../pageManager/modals/pinStory/modal'
import { GridContextProvider, GridDropZone, GridItem } from 'react-grid-dnd'
import { STORY_ACTION } from '../writingStory/utils'

const QuicksManager = () => {
  const {
    filteredQuicks,
    saveMode,

    handlePinStoryModalOpen,
    handlePinStoryModalClose,
    handlePinStoryModalUpload,

    removeFromQuicks,

    onChange,

    commonEntitiesTranslation,
    quicksTranslation
  } = useQuicksManager()

  return (
    <Card>
      <CardHeader
        title={quicksTranslation?.listing?.title}
        action={
          <Button
            variant='contained'
            onClick={() => {
              handlePinStoryModalOpen()
            }}
          >
            {commonEntitiesTranslation?.pinStories?.title}
          </Button>
        }
      />
      {!isNonEmptyArray(filteredQuicks.selected) ? (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      ) : (
        <CardContent sx={{ height: '100vh', overflow: 'auto' }}>
          <GridContextProvider onChange={onChange}>
            <GridDropZone
              id='selected'
              boxesPerRow={4}
              rowHeight={400}
              style={{ height: 400 * Math.ceil(MAX_QUICKS_COUNT / 4) }}
            >
              {filteredQuicks?.selected?.map(quickInfo => {
                return (
                  <GridItem key={quickInfo?._id}>
                    <div className='grid-item'>
                      <BannerImageCard
                        title={quickInfo?.mid_heading || quickInfo?.small_heading || quickInfo?.long_heading || 'No headline assigned'}
                        imgSrc={generateAspectRatioImageURL(quickInfo?.images)}
                        onCloseHandler={
                          quickInfo
                            ? () => {
                              removeFromQuicks(quickInfo)
                            }
                            : null
                        }
                      />
                    </div>
                  </GridItem>
                )
              })}
            </GridDropZone>
          </GridContextProvider>
        </CardContent>
      )}

      <PinStoryModal
        open={saveMode}
        handlePinStoryModalClose={handlePinStoryModalClose}
        handlePinStoriesModalUpload={handlePinStoryModalUpload}
        filteredStories={filteredQuicks}
        storyType={'ALL'}
        maxSelectableRows={getLatestMaxStoriesCount(MAX_QUICKS_COUNT, filteredQuicks.selected)}
        action={STORY_ACTION.LIVE_STORIES.secoundaryValue}
      />
    </Card>
  )
}

export default QuicksManager
