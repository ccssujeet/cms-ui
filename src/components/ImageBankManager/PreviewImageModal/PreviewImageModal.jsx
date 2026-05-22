import Icon from 'src/@core/components/icon'
import { dialogStyles } from '../../../utils/Styles'

const { Dialog, DialogTitle, DialogContent, Card, CardMedia, IconButton } = require('@mui/material')

const PreviewImageModal = props => {
  const { previewImage, handleClosePreview } = props

  return (
    <Dialog
      classes={{ paper: 'custom-dialog-paper' }}
      PaperProps={{
        style: dialogStyles.dialogPaper
      }}
      open={previewImage !== undefined}
      onClose={handleClosePreview}
    >
      <DialogTitle>
        Image Preview
        <IconButton size='small' onClick={handleClosePreview} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {previewImage && (
          <Card sx={{ minWidth: '30%', width: '100%%' }}>
            <CardMedia sx={{ height: '70vh' }}>
              <img
                src={previewImage}
                style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                alt='preview image'
              />
            </CardMedia>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default PreviewImageModal
