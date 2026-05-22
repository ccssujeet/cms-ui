// ** MUI Imports
import { Card, CardContent, Grid, Tooltip, Typography } from '@mui/material'

// import Box from '@mui/material/Box';
import LockIcon from '@mui/icons-material/Lock'
import LockOpenIcon from '@mui/icons-material/LockOpen'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import RedirectionButton from 'src/components/redirection-btn'
import { capitalize } from 'src/components/writingStory/utils'
import { newsTypeStyle, storyLockUnlockStyle } from 'src/components/writingStory/utils/Constants'
import { MODULE } from 'src/translations/constants'
import { NEWS_TYPE, USER_ROLE } from 'src/utils/Constants'
import useWritingStoryPage from '../useWritingStoryPage'
import StoryLockConfirmation from 'src/components/writingStory/write/storyLockConfirmation'
import { isNonEmptyObject } from 'src/utils'

const WritingStoryEdit = () => {
  // ** Custom Hooks
  const {
    Page,
    page,

    writePageFormDetails,

    performToggleStoryLock,

    showStatusToggle,

    storyLockConfirmationVisibility,
    setStoryLockConfirmationVisibility,

    storyWritingTranslation,
    commonEntitiesTranslation,

    isLocked,

    userData,

    role
  } = useWritingStoryPage()

  // Variables
  const storyLocked = writePageFormDetails?.is_picked
  const ToggleLockIcon = storyLocked ? LockIcon : LockOpenIcon
  const storyUpdateTranslation = storyWritingTranslation?.[MODULE.creation]

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Grid container spacing={3} justifyContent={"space-between"}>
                <Grid item xs={2} textAlign={"left"}>
                  {(writePageFormDetails?.info?.createdBy?.name?.length > 0) && (
                    <Typography
                      sx={{ width: 'fit-content', backgroundColor: '#e86e30', color: 'white', fontWeight: 700, p: 2, borderRadius: '5px' }}
                    >
                      {`Created By - ${capitalize(writePageFormDetails?.info?.createdBy?.name)}`}
                    </Typography>
                  )}
                </Grid>
                <Grid item xs={1.1}>
                  {(
                    writePageFormDetails?.categoryFullUrl &&
                    writePageFormDetails?.categoryFullUrl !== 'undefined' &&
                    writePageFormDetails?.categoryFullUrl !== null &&
                    !Number.isNaN(writePageFormDetails?.categoryFullUrl)
                  ) && (
                      <RedirectionButton storyUrl={writePageFormDetails.categoryFullUrl} />
                    )}
                </Grid>

                <Grid item xs={12}>
                  <Grid container spacing={3} justifyContent={'center'}>
                    {showStatusToggle && (
                      <Grid item xs={2} style={storyLockUnlockStyle}>
                        <Tooltip title={storyLocked ? 'Unlock the story' : 'Lock the story'} placement='top'>
                          <Typography
                            onClick={() => {
                              performToggleStoryLock()
                            }}
                            sx={{
                              width: '100%',
                              backgroundColor: storyLocked ? 'red' : 'green',
                              color: 'white',
                              fontWeight: 700,
                              p: 2,
                              borderRadius: '5px',
                              cursor: 'pointer',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              gap: 3
                            }}
                          >
                            <ToggleLockIcon />
                            {storyLocked ? `This story is now locked` : `This story is now open`}
                          </Typography>
                        </Tooltip>
                      </Grid>
                    )}
                    {writePageFormDetails?.redirect_url && (
                      <Grid item xs={1.5} style={newsTypeStyle}>
                        <Typography
                          sx={{ width: '100%', textAlign: 'center', backgroundColor: '#7F00FF', color: 'white', fontWeight: 700, p: 2, borderRadius: '5px' }}
                        >
                          Redirected
                        </Typography>
                      </Grid>
                    )}

                    {writePageFormDetails?.status && (
                      <Grid item xs={1.5} style={newsTypeStyle}>
                        <Typography
                          sx={{ width: '100%', textAlign: 'center', backgroundColor: 'green', color: 'white', fontWeight: 700, p: 2, borderRadius: '5px' }}
                        >
                          {capitalize(writePageFormDetails?.status)}
                        </Typography>
                      </Grid>
                    )}

                    {writePageFormDetails?.news_type && (
                      <Grid item xs={1.5} style={newsTypeStyle}>
                        <Typography
                          sx={{ width: '100%', textAlign: 'center', backgroundColor: 'red', color: 'white', fontWeight: 700, p: 2, borderRadius: '5px' }}
                        >
                          {NEWS_TYPE?.[writePageFormDetails?.news_type]?.display(commonEntitiesTranslation)}
                        </Typography>
                      </Grid>
                    )}
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  <Stepper activeStep={page} alternativeLabel>
                    {storyUpdateTranslation?.steps &&
                      Object.values(storyUpdateTranslation?.steps)?.map((step, index) => (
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
          <Page />
        </Grid>

        <StoryLockConfirmation
          open={storyLockConfirmationVisibility}
          setStoryLockConfirmationVisibility={setStoryLockConfirmationVisibility}
          handlePositive={performToggleStoryLock}
        />
      </Grid>

      {isLocked && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 2000,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div
            style={{
              backgroundColor: '#fff',
              padding: '2.5rem',
              borderRadius: '16px',
              maxWidth: '600px',
              width: '100%',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.25)',
              textAlign: 'center',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <LockIcon style={{ fontSize: 56, color: '#d10014', marginBottom: '1.2rem' }} />

            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#333', marginBottom: '0.5rem' }}>
              Story Locked
            </h2>

            <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '1.5rem' }}>
              This story is currently being edited by another user. Please try again later.
            </p>

            {isNonEmptyObject(writePageFormDetails) && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#d10014' }}>
                  {writePageFormDetails?.mid_heading ||
                    writePageFormDetails?.small_heading ||
                    writePageFormDetails?.long_heading ||
                    writePageFormDetails?.story_line ||
                    'No headline assigned'}
                </h3>
              </div>
            )}

            {userData && (
              <div
                style={{
                  backgroundColor: '#f9f9f9',
                  border: '1px solid #ddd',
                  borderRadius: '10px',
                  padding: '1rem',
                  marginBottom: '1.5rem',
                  textAlign: 'left',
                  fontSize: '0.95rem',
                  color: '#444',
                }}
              >
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>User:</strong>{' '}
                  {`${userData?.firstName || ''} ${userData?.lastName || ''}`.trim() || 'Unknown'}
                </div>
                {
                  userData?.accountType &&
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>Account Type:</strong> {userData?.accountType || 'N/A'}
                  </div>
                }
                <div>
                  <strong>Email:</strong> {userData?.email || 'N/A'}
                </div>
              </div>
            )}

            {writePageFormDetails?.categoryFullUrl && (
              <a
                href={writePageFormDetails?.categoryFullUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  marginTop: '1rem',
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: '#fff',
                  backgroundColor: '#d10014',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                  transition: 'background-color 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#a80010';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#d10014';
                }}
              >
                Open Story
              </a>
            )}

            <a
              href={USER_ROLE?.[role]?.dashboardPath}
              style={{
                display: 'inline-block',
                marginTop: '1rem',
                marginLeft: '1rem',
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 600,
                color: '#fff',
                backgroundColor: '#333',
                borderRadius: '8px',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                transition: 'background-color 0.3s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#111';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#333';
              }}
            >
              Go to Listing
            </a>

          </div>
        </div>
      )}

    </>
  )
}

export default WritingStoryEdit
