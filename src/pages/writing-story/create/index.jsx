// ** MUI Imports
import { Grid, Card, CardContent, Tabs, Tab, Typography } from '@mui/material'

// import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import useWritingStoryPage from '../useWritingStoryPage'
import { RepublicSnackBar } from 'src/components/common/RepublicSnackBar'
import { NEWS_TYPE, STORY_INITIAL_ACTION } from 'src/utils/Constants'
import { TabContext, TabPanel } from '@mui/lab'
import AssignStory from 'src/components/assignStory/create'
import { newsTypeStyle } from 'src/components/writingStory/utils/Constants'
import { MODULE } from 'src/translations/constants'
import RepublicSpinner from 'src/components/common/spinner'

const WritingStoryPage = props => {
  const {
    writePageFormDetails,

    userModuleConfig,

    Page,

    page,

    responseInfo,
    setResponseInfo,

    selectedTab,
    setSelectedTab,

    storyWritingTranslation,
    commonEntitiesTranslation,

    // isLocked,
  } = useWritingStoryPage(props)

  const storyCreation = storyWritingTranslation?.[MODULE.creation]

  return (
    <>
      <TabContext value={selectedTab}>
        <Tabs
          value={selectedTab}
          onChange={(_, newValue) => {
            setSelectedTab(newValue)
          }}
        >
          {userModuleConfig?.story?.assign?.visibility && (
            <Tab
              value={STORY_INITIAL_ACTION.ASSIGN.value}
              label={STORY_INITIAL_ACTION.ASSIGN.display(storyWritingTranslation?.[MODULE.assignment]?.title)}
            />
          )}
          {userModuleConfig?.story?.create?.visibility && (
            <Tab
              value={STORY_INITIAL_ACTION.WRITE.value}
              label={STORY_INITIAL_ACTION.WRITE.display(storyWritingTranslation?.[MODULE.creation]?.title)}
            />
          )}
        </Tabs>
        {userModuleConfig?.story?.assign?.visibility && (
          <TabPanel value={STORY_INITIAL_ACTION.ASSIGN.value}>
            <AssignStory />
          </TabPanel>
        )}
        {userModuleConfig?.story?.create?.visibility && (
          <TabPanel value={STORY_INITIAL_ACTION.WRITE.value}>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Grid container>
                      {writePageFormDetails?.news_type && (
                        <Grid item xs={12} style={newsTypeStyle}>
                          <Typography
                            sx={{ backgroundColor: 'red', color: 'white', fontWeight: 700, p: 2, borderRadius: '5px' }}
                          >
                            {NEWS_TYPE?.[writePageFormDetails?.news_type]?.display(commonEntitiesTranslation)}
                          </Typography>
                        </Grid>
                      )}
                      <Grid item xs={12}>
                        <Stepper activeStep={page} alternativeLabel>
                          {storyCreation?.steps &&
                            Object.values(storyCreation?.steps)?.map((step, index) => (
                              <Step key={index}>
                                <StepLabel>{step?.title}</StepLabel>
                              </Step>
                            ))}
                        </Stepper>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                {writePageFormDetails?._id ?
                  <Page /> : <RepublicSpinner open={true} />
                }
              </Grid>
            </Grid>
          </TabPanel>
        )}
      </TabContext>

      {/* {isLocked && (
        <div className="fixed top-0 left-0 z-[2000] w-screen h-screen bg-black bg-opacity-60 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md text-center max-w-md">
            <h2 className="text-lg font-bold mb-2">Story Locked</h2>
            <p className="text-sm">This story is currently being edited by another user. Please try again later.</p>
          </div>
        </div>
      )} */}

      <RepublicSnackBar
        open={responseInfo.completed}
        message={responseInfo.message}
        severity={responseInfo.status}
        handleClose={() => {
          setResponseInfo(prevState => ({ ...prevState, completed: false }))
        }}
      />
    </>
  )
}

export default WritingStoryPage
