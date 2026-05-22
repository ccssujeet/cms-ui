import {
  Box,
  Button,
  CardHeader,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  FormGroup,
  Stack,
  Typography
} from '@mui/material'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'

import { RepublicDialog } from 'src/components/common/republicDialog'
import RepublicSpinner from 'src/components/common/spinner'
import { MODULE } from 'src/translations/constants'
import {
  CURRENT_DATETIME,
  DATETIME_FORMAT,
  EOD_DATETIME,
  TIME_FORMAT,
  TIME_INTERVALS,
  getCurrentTime,
  getFormatedDate
} from 'src/utils/Date'
import { STORY_ACTION, STORY_STATUS } from '../utils'
import { usePublish } from './usePublish'

import { capitalize } from 'lodash'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { CustomInput, isNonEmptyArray } from 'src/utils'
import { STORY_TYPE } from 'src/utils/Constants'

function Publish(props) {
  const { writePageFormDetails } = props

  const {
    loading,
    currentUserId,

    publishConfig,

    writingPageConfig,

    performPublishStory,
    performSubmitStory,
    performScheduleStory,

    goToPreviousPage,

    selectedStoryAction,
    setSelectedStoryAction,

    socialSharingPlatform,
    setSocialSharingPlatform,

    sharingPlatforms,

    scheduleDatetime,
    setScheduleDatetime,

    getPublishDatetime,

    storyWritingTranslation,
    previewPageUrl,

    onEditAiSummaryClick
  } = usePublish(props)

  const dialogTranslation = storyWritingTranslation?.dialog
  const sectionTranslation = storyWritingTranslation?.section
  const formFieldsTranslation = storyWritingTranslation?.formFields
  const actionTranslation = storyWritingTranslation?.[MODULE.creation]?.action

  const PreviewFooterActionables = () => {
    return (
      <>
        <Grid container spacing={5}>
          <Grid item xs={1.5}>
            <Button fullWidth onClick={goToPreviousPage} type='button' color='primary' variant='contained'>
              {actionTranslation?.previous}
            </Button>
          </Grid>

          {publishConfig?.actions(writePageFormDetails, currentUserId)?.preview?.visibility && (
            <Grid item xs={1.5}>
              <Button fullWidth target='_blank' href={previewPageUrl} variant='contained' color='info'>
                {actionTranslation?.preview}
              </Button>
            </Grid>
          )}

          {/* Role - Editor/lead - only visible before publishing */}
          {/* {writePageFormDetails?.status !== STORY_STATUS.PUBLISH &&
            publishConfig?.actions(writePageFormDetails, currentUserId)?.schedule?.visibility && (
              <Grid item xs={1.5}>
                <Button
                  fullWidth
                  onClick={() => {
                    setSelectedStoryAction(STORY_ACTION.SCHEDULE)
                  }}
                  type='submit'
                  variant='contained'
                  color='secondary'
                >
                  {actionTranslation?.schedule}
                </Button>
              </Grid>
            )} */}

          {/* Role - Editor/Writer/Lead - only visible before publishing */}
          {writePageFormDetails?.status !== STORY_STATUS.PUBLISH &&
            publishConfig?.actions(writePageFormDetails, currentUserId)?.submit?.visibility && (
              <Grid item xs={1.5}>
                <Button fullWidth onClick={performSubmitStory} type='button' variant='contained' color='success'>
                  {actionTranslation?.submit}
                </Button>
              </Grid>
            )}

          {/* Role - Editor/lead */}
          {publishConfig?.actions(writePageFormDetails, currentUserId)?.publish?.visibility && (
            <Grid item xs={1.5}>
              <Button
                fullWidth
                onClick={() => {
                  setScheduleDatetime(new Date())
                  setSelectedStoryAction(STORY_ACTION.PUBLISH)
                }}
                type='submit'
                variant='contained'
                color='success'
              >
                {actionTranslation?.publish}
              </Button>
            </Grid>
          )}
        </Grid>
      </>
    )
  }

  const pathArray = writePageFormDetails?.completeSlug?.split('/')?.slice(0, -1)

  return (
    <Grid container spacing={5}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <div className='wrapper'>
              <div className='contentWrapper'>
                <div className='mockupwrap'>
                  <div className='desktopframe'>
                    <div className='idframe'>
                      <img src='/images/storyPreview/imac-flat.jpg' alt='' />
                      <div className='displayFrame'>
                        <iframe src={previewPageUrl} allowfullscreen></iframe>
                      </div>
                    </div>
                  </div>
                  <div className='tabframe'>
                    <div className='idframe'>
                      <img src='/images/storyPreview/tablet-frame.jpg' alt='' />
                      <div className='displaytabframe'>
                        <iframe src={previewPageUrl} allowfullscreen></iframe>
                      </div>
                    </div>
                  </div>
                  <div className='mobframe'>
                    <div className='idframe'>
                      <img src='/images/storyPreview/mobile-frame.jpg' alt='' />
                      <div className='displaymobframe'>
                        <iframe src={previewPageUrl} allowfullscreen></iframe>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Grid>

      {sharingPlatforms?.length > 0 && (
        <Grid item xs={12}>
          <Card>
            <CardHeader title={sectionTranslation?.socialSharing?.title} />
            <CardContent>
              <Grid container>
                <FormGroup>
                  {sharingPlatforms?.map((eachPlatform, index) => {
                    return (
                      <Grid item xs={12} key={index}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              color='info'
                              checked={eachPlatform.checked}
                              onChange={event => {
                                const updatedPlatform = {
                                  ...eachPlatform,
                                  checked: event.target.checked
                                }

                                setSocialSharingPlatform({
                                  ...socialSharingPlatform,
                                  [eachPlatform.value]: updatedPlatform
                                })
                              }}
                            />
                          }
                          label={
                            <Typography sx={eachPlatform?.checkboxStyle}>
                              {eachPlatform?.display(sectionTranslation) ?? ''}
                              {eachPlatform?.icon ?? <></>}
                            </Typography>
                          }
                        />
                      </Grid>
                    )
                  })}
                </FormGroup>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      )}

      <Grid item xs={12}>
        <Card>
          <CardContent>
            <PreviewFooterActionables />
          </CardContent>
        </Card>
      </Grid>

      <RepublicSpinner open={loading} />

      <RepublicDialog
        maxWidth='md'
        title={dialogTranslation?.title}
        open={selectedStoryAction !== false}
        positiveLabel={dialogTranslation?.action?.yes(
          selectedStoryAction === STORY_ACTION.PUBLISH ? 'Publish Now.' : 'Schedule It.'
        )}
        handlePositive={() => {
          if (selectedStoryAction === STORY_ACTION.PUBLISH) {
            performPublishStory()
          } else if (selectedStoryAction === STORY_ACTION.SCHEDULE) {
            performScheduleStory()
          }
        }}
        positiveProperties={{ disabled: false }}
        negativeLabel={dialogTranslation?.action?.no}
        handleNegative={() => {
          setSelectedStoryAction(false)
        }}
        handleClose={() => {
          setSelectedStoryAction(false)
        }}
        description={
          <Grid container height={writePageFormDetails?.status === STORY_STATUS.PUBLISH ? '50vh' : '35vh'}>
            <Card sx={{ width: '100%', m: 2, borderRadius: 2, boxShadow: 3 }}>
              <CardContent>
                {/* Title */}
                <Typography variant='h5' textAlign='center' fontWeight={600} gutterBottom>
                  {dialogTranslation?.message(selectedStoryAction === STORY_ACTION.PUBLISH ? 'Publish' : 'Schedule')}
                </Typography>

                <Divider sx={{ my: 2 }} />

                {/* Publish Info */}
                <Typography variant='subtitle1' fontWeight={600} gutterBottom>
                  Publish Info
                </Typography>

                <Grid container spacing={1} alignItems='center'>
                  {/* Publish At */}
                  <Grid item xs={4}>
                    <Typography fontWeight={600}>{dialogTranslation?.publishAt}:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    {!writingPageConfig?.publishDateTime?.visibility || selectedStoryAction === STORY_ACTION.PUBLISH ? (
                      <Typography>{getPublishDatetime()}</Typography>
                    ) : (
                      <DatePickerWrapper>
                        <DatePicker
                          showTimeSelect
                          timeFormat={TIME_FORMAT}
                          timeIntervals={TIME_INTERVALS}
                          selected={scheduleDatetime}
                          minDate={!writingPageConfig?.publishDateTime?.allowPastDateSelection && CURRENT_DATETIME}
                          minTime={!writingPageConfig?.publishDateTime?.allowPastDateSelection && scheduleDatetime}
                          maxTime={!writingPageConfig?.publishDateTime?.allowPastDateSelection && EOD_DATETIME}
                          dateFormat={DATETIME_FORMAT}
                          onChange={date => setScheduleDatetime(date)}
                          popperPlacement='left-end'
                          popperProps={{ strategy: 'fixed' }}
                          customInput={<CustomInput label={formFieldsTranslation?.publishDateTime} />}
                        />
                      </DatePickerWrapper>
                    )}
                  </Grid>

                  {/* Update At */}
                  {writePageFormDetails?.status === STORY_STATUS.PUBLISH && (
                    <>
                      <Grid item xs={4}>
                        <Typography fontWeight={600}>{dialogTranslation?.updateAt}:</Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography>{getFormatedDate(getCurrentTime())}</Typography>
                      </Grid>
                    </>
                  )}
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Story Info */}
                <Typography variant='subtitle1' fontWeight={600} gutterBottom>
                  Story Info
                </Typography>

                <Grid container spacing={1} alignItems='center'>
                  {/* Long Headline */}
                  <Grid item xs={4}>
                    <Typography fontWeight={600}>{dialogTranslation?.longHeadline}:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography>{writePageFormDetails?.long_heading || 'Long headline not found'}</Typography>
                  </Grid>

                  {/* Slug */}
                  <Grid item xs={4}>
                    <Typography fontWeight={600}>{dialogTranslation?.completeSlug || 'Complete Slug'}:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography>{writePageFormDetails?.completeSlug || 'Slug not found'}</Typography>
                  </Grid>

                  {/* Category */}
                  <Grid item xs={4}>
                    <Typography fontWeight={600}>{dialogTranslation?.category}:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Stack direction='row' spacing={1} flexWrap='wrap'>
                      {pathArray?.map((item, index) => (
                        <Stack key={index} direction='row' alignItems='center'>
                          <Chip
                            label={<Typography sx={{ whiteSpace: 'pre-line' }}>{capitalize(item)}</Typography>}
                            sx={{ height: 'fit-content', p: '3px' }}
                          />
                          {index + 1 < pathArray.length && <Typography mx={0.5}>/</Typography>}
                        </Stack>
                      ))}
                    </Stack>
                  </Grid>
                </Grid>

                {/* AI Summary */}
                {isNonEmptyArray(writePageFormDetails?.ai_summary) && (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Stack direction='row' alignItems='center' justifyContent='space-between'>
                      <Typography variant='subtitle1' fontWeight={600}>
                        {dialogTranslation?.aiSummary || 'AI Summary'}
                      </Typography>

                      <Button variant='text' size='small' onClick={onEditAiSummaryClick}>
                        🖋️Edit
                      </Button>
                    </Stack>

                    <Box sx={{ px: 1, mt: 1 }}>
                      <Stack spacing={1}>
                        {writePageFormDetails?.ai_summary?.map((item, index) => (
                          <Typography key={item.id} fontSize={14}>
                            {index + 1}. {item.point}
                          </Typography>
                        ))}
                      </Stack>
                    </Box>
                  </>
                )}
              </CardContent>
            </Card>
          </Grid>
        }
      />
    </Grid>
  )
}

export default Publish
