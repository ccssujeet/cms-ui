import { Button, Card, CardContent, CardHeader, Grid, Stack, Typography } from "@mui/material"
import Image from "next/image"
import PinStoryTemplate from "src/components/common/republicLayouts/pinStoryTemplate"
import { generateAspectRatioImageURL, getLatestMaxStoriesCount, isNonEmptyArray } from "src/utils"
import { BORDER_RADIUS, CARD_TEMPLATE_TYPE, PAGE_TYPE, WIDGET_TYPE } from "src/utils/Constants"
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import _ from "lodash"
import { formatDistanceToNow } from "date-fns"
import { TimelineOppositeContent } from "@mui/lab"

// ** Icon Imports
import Icon from 'src/@core/components/icon'

const BigBreakingNews = (props) => {

  // ** Props
  const { pageManagerTranslation, sectionInfo, handleWidgetModalOpen, confirmDeleteActionHandler } = props
  const { groupPin } = sectionInfo

  const detailPageTranslation = pageManagerTranslation?.detailPage

  // ** Variables

  const bigBreakingSection = getModifiedSection(groupPin?.[0])
  const liveUpdateSection = getModifiedSection(groupPin?.[1])
  const deepDiveSection = getModifiedSection(groupPin?.[2])

  const bigBreakingPinnedStory = bigBreakingSection?.pinStories?.[0]
  const liveBlogUpdates = liveUpdateSection?.pinStories?.[0]?.live_blog_texts ?? []

  // ** Methods
  function getModifiedSection(pinGroup) {
    if (pinGroup) {
      return {
        ...pinGroup,
        widgetType: Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === pinGroup?.widgetType),
        parentWidgetType: Object.values(WIDGET_TYPE).find(eachWidget => eachWidget?.type === sectionInfo.widgetType?.type),
        parentWidgetId: sectionInfo?._id
      }
    }

    return {}
  }

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={12}>
          <Typography color={'white'} variant="h4">{bigBreakingPinnedStory?.long_heading || bigBreakingPinnedStory?.mid_heading || bigBreakingPinnedStory?.small_heading || 'No Headline Assigned'}</Typography>
        </Grid>
        <Grid item xs={12}>
          <Grid container height={'100%'}>
            {
              bigBreakingSection && <Grid item xs={8}>
                <Grid container gap={2}>
                  <Grid item xs={12} textAlign={'right'}>
                    <Button
                      style={{ borderRadius: BORDER_RADIUS, color: 'white' }}
                      variant='outlined'
                      color='info'
                      onClick={() => {
                        handleWidgetModalOpen(bigBreakingSection)
                      }}
                    >
                      {`${detailPageTranslation?.action?.update} ${sectionInfo?.title ?? ''}`}
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Image src={generateAspectRatioImageURL(bigBreakingPinnedStory?.image)}
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{ width: '100%', height: '60vh' }}
                      loading="lazy" />
                  </Grid>
                </Grid>
              </Grid>
            }
            {
              liveUpdateSection && <>

                {/* Do not remove this Grid, We've kept it to maintain the style */}
                <Grid item xs={0.15}></Grid>

                <Grid item xs={3.85}>
                  <Grid container gap={2}>
                    <Grid item xs={12} textAlign={'right'}>
                      <Button
                        style={{ borderRadius: BORDER_RADIUS, color: 'white' }}
                        variant='outlined'
                        color='info'
                        onClick={() => {
                          handleWidgetModalOpen(liveUpdateSection)
                        }}
                      >
                        {`${detailPageTranslation?.action?.update} Live Updates`}
                      </Button>
                    </Grid>
                    <Grid item xs={12} style={{ display: 'flex', height: '60vh', justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff0f0' }}>
                      {
                        isNonEmptyArray(liveBlogUpdates) ? <Timeline style={{ alignItems: 'flex-start' }}>
                          {liveBlogUpdates?.map((eachLiveUpdate, index) => {
                            return <TimelineItem key={index}>
                              <TimelineOppositeContent style={{ maxWidth: "1px", paddingLeft: '0px', paddingRight: '0px' }} />
                              <TimelineSeparator>
                                <TimelineDot />
                                <TimelineConnector />
                              </TimelineSeparator>
                              <TimelineContent>
                                <Stack direction={"column"}>
                                  <Stack direction="row" alignItems="center" gap={1}>
                                    <Typography color="#BC0012" variant="body1">{`${formatDistanceToNow(new Date(eachLiveUpdate?.updatedAt))} ago`}</Typography>
                                    {eachLiveUpdate.pin && <Icon icon={'mdi:pin'} color="#BC0012" fontSize={15} />}
                                  </Stack>
                                  <Typography color="black" variant="subtitle2">{_.startCase(eachLiveUpdate?.header)}</Typography>
                                </Stack>
                              </TimelineContent>
                            </TimelineItem>
                          })}
                        </Timeline> : <Typography variant="h6">No Live Updates</Typography>
                      }
                    </Grid>
                  </Grid>
                </Grid>
              </>
            }
          </Grid>
        </Grid>
        {
          deepDiveSection && <>
            <Grid item xs={12}>
              <Card>
                <CardHeader
                  title={
                    <Typography fontSize={18} display={'flex'} alignItems={'center'}>
                      {detailPageTranslation?.sectionTitle}: &nbsp;
                      <Typography variant='h6' fontSize={20}>
                        ( {deepDiveSection?.title || 'No Section Name Assigned'} )
                      </Typography>
                    </Typography>
                  }
                  action={
                    <Button
                      style={{ borderRadius: BORDER_RADIUS }}
                      variant='outlined'
                      color='info'
                      onClick={() => {
                        handleWidgetModalOpen(deepDiveSection)
                      }}
                    >
                      {`${detailPageTranslation?.action?.update} Relatable Stories`}
                    </Button>
                  }
                />
                <CardContent>
                  <Stack direction={'row'} overflow={'auto'} gap={2} width={'100%'}>
                    <PinStoryTemplate
                      pageType={PAGE_TYPE.PAGE.key}
                      sectionInfo={deepDiveSection}
                      cardType={CARD_TEMPLATE_TYPE.cardWithImage}
                      style={{ minWidth: '30%', width: '30%' }}
                    />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </>
        }
      </Grid >
    </>
  )
}

export default BigBreakingNews