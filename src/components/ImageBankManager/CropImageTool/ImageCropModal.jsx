import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material'
import ImageCropField from './ImageCropField'
import Icon from 'src/@core/components/icon'
import { dialogStyles } from '../../../utils/Styles'

const ImageCropModal = props => {
  const { file, aspectRatio, cropModalCloseHandler, handleCropedImageSuccess, imageURL, imageName } = props

  return (
    <>
      <Dialog
        classes={{ paper: 'custom-dialog-paper' }}
        PaperProps={{
          style: dialogStyles.dialogPaper
        }}
        open={file != undefined || imageURL}
        fullWidth
        maxWidth='xl'
        onClose={cropModalCloseHandler}
      >
        <DialogTitle>
          Image Cropping - {aspectRatio?.display}
          <IconButton
            size='small'
            onClick={cropModalCloseHandler}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <ImageCropField
            file={file}
            aspectRatio={aspectRatio}
            handleCropedImageSuccess={handleCropedImageSuccess}
            cropModalCloseHandler={cropModalCloseHandler}
            imageURL={imageURL}
            imageName={imageName}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ImageCropModal
