// ** MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'

import FileUploader from './FileUploader'

// ** Styled Component
import DropzoneWrapper from 'src/@core/styles/libs/react-dropzone'

const Media = () => {
  return (
    <>
      <DropzoneWrapper>
        <Grid item xs={12}>
          <Card title='Upload Files with Restrictions'>
            <FileUploader />
          </Card>
        </Grid>
      </DropzoneWrapper>
    </>
  )
}

Media.acl = {
  action: 'read',
  subject: 'media'
}

export default Media
