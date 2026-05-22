// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton } from '@mui/material'
import RepublicSpinner from 'src/components/common/spinner'

export const GenerateStoryModal = props => {
  const { loading, open, onClose, fields, applyChanges, regenerate } = props

  return (
    <>
      <Dialog open={open} maxWidth='lx' fullScreen onClose={onClose}>
        <DialogTitle >
          AI Generated Story
          <IconButton size='small' onClick={onClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Grid container gap={5}>
            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={3}>
                  <label style={{ fontSize: 20 }}>Keywords:</label>
                </Grid>
                <Grid item xs={9}>
                  {Array.isArray(fields?.keywords) ? fields.keywords.join(' ') : fields?.keywords}
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={3}>
                  <label style={{ fontSize: 20 }}>Long Heading:</label>
                </Grid>
                <Grid item xs={9}>
                  {fields?.long_heading}
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={3}>
                  <label style={{ fontSize: 20 }}>Mid Heading:</label>
                </Grid>
                <Grid item xs={9}>
                  {fields?.mid_heading}
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={3}>
                  <label style={{ fontSize: 20 }}>Short Heading:</label>
                </Grid>
                <Grid item xs={9}>
                  {fields?.small_heading}
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={3}>
                  <label style={{ fontSize: 20 }}>Summary:</label>
                </Grid>
                <Grid item xs={9}>
                  {fields?.summary}
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={3}>
                  <label style={{ fontSize: 20 }}>Description:</label>
                </Grid>
                <Grid item xs={12}>
                  <div dangerouslySetInnerHTML={{ __html: fields?.description }}></div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Grid
            container
            style={{
              display: 'flex',
              alignItems: 'end',
              justifyContent: 'end',
              paddingTop: 10,
              gap: 20
            }}
          >
            <Grid item xs={2}>
              <Button disabled={loading} fullWidth variant={'contained'} color={'secondary'} onClick={regenerate}>
                Regenerate
              </Button>
            </Grid>
            <Grid item xs={2}>
              <Button disabled={loading} fullWidth variant={'contained'} color={'success'} onClick={applyChanges}>
                Apply Changes
              </Button>
            </Grid>
          </Grid>
        </DialogActions>
        <RepublicSpinner open={loading} />
      </Dialog>
    </>
  )
}
