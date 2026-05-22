import { Icon } from '@iconify/react'
import { Button, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton } from '@mui/material'
import React, { useEffect, useState } from 'react'
import RepublicSpinner from 'src/components/common/spinner'
import { UPDATE_USER, USERS_APROVAL } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'

const UserProfileViewModal = (props) => {

  // ** Props
  const { viewModel, handleModalClose, getList } = props
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(false)


  // ** States





  // ** Functions

  const getUserProfile = async () => {

    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setUserProfile(response.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(USERS_APROVAL(viewModel), responseHandler)
  }

  // 

  const takeUserAction = async (action) => {

    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        handleModalClose()
        getList()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    putApiCall(USERS_APROVAL(viewModel, action), {}, responseHandler)
  }






  // ** useEffect
  useEffect(() => {
    if (viewModel) {
      getUserProfile()
    }
  }, [viewModel])



  return (
    <>
      <Dialog open={viewModel} maxWidth='lg' fullWidth onClose={() => { }}>
        {/* <DialogTitle> */}
        <DialogTitle>
          View User Profile Update Request
          <IconButton
            size='small'
            onClick={() => {
              handleModalClose()
            }}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <CardContent>
            <Grid container gap={5}>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>First Name:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.firstName}
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Last Name:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.lastName}
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Bio:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.description}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Designation:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.designation}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Gender:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.gender}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>DOB:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.dob?.substring(0, 10)}
                  </Grid>
                </Grid>
              </Grid>
            
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Facebook:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.facebook}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Twitter:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.twitter}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Linkedin:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.linkedin}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Instagram:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.instagram}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Threads:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.threads}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Pinterest:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.pinterest}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Youtube:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.youtube}
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <label style={{ fontSize: 20 }}>Wikipedia:</label>
                  </Grid>
                  <Grid item xs={9}>
                    {userProfile?.wikipedia}
                  </Grid>
                </Grid>
              </Grid>

            </Grid>

          </CardContent>
        </DialogContent>

        <DialogActions>
          <Button
            variant='contained'
            color='error'
            onClick={() => {
              takeUserAction('REJECTED')
            }}
          >
            Reject
          </Button>
          <Button
            variant='contained'
            color='success'
            onClick={() => {
              takeUserAction('APPROVED')
            }}
          >
            Approve
          </Button>

        </DialogActions>
        <RepublicSpinner open={loading} />
      </Dialog>

    </>
  )
}

export default UserProfileViewModal