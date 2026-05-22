import { ReactCrop } from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'
import useImageCropField from './useImageCropField'
import { IMAGE_ASPECT_RATIO } from 'src/utils/Constants'
import { Button, Grid, Typography } from '@mui/material'
import { RepublicSnackBar } from '../../common/RepublicSnackBar'
import ForwardIcon from '@mui/icons-material/Forward'

const ImageCropField = props => {
  const { aspectRatio = IMAGE_ASPECT_RATIO['16_9'].value } = props

  const {
    error,
    closeError,

    onImageLoaded,
    onCropComplete,
    onCropChange,
    onLoad,

    src,
    crop,
    canvasRef,
    imgRef,

    cropImageHandler,
    cropedFileImage
  } = useImageCropField(props)

  return (
    <>
      <Grid container display={'flex'} flexDirection={'row'} alignItems={'center'} justifyContent={'center'}>
        <Grid item xs={5.5} display={'flex'} alignItems={'center'} justifyContent={'center'}>
          {src && (
            <ReactCrop
              ref={imgRef}
              crop={crop}
              aspect={aspectRatio?.value}
              keepSelection
              onImageLoaded={onImageLoaded}
              onComplete={onCropComplete}
              onChange={onCropChange}
              style={{ width: '50%' }}
            >
              <img cross-origin='use-credentials' alt='imageCrop' onLoad={onLoad} src={src} />
            </ReactCrop>
          )}
        </Grid>

        <Grid item xs={1} display={'flex'} flexDirection={'column'} alignItems={'center'} justifyContent={'center'}>
          <ForwardIcon style={{ fontSize: '30px' }} />
          <Typography variant='h6'>Preview</Typography>
        </Grid>
        <Grid item xs={5.5} display={'flex'} alignItems={'center'} justifyContent={'center'}>
          <canvas style={{ border: '2px solid #7f7f7f' }} id={'drawImage'} ref={canvasRef}></canvas>
        </Grid>
      </Grid>
      <Button disabled={!cropedFileImage} variant='contained' onClick={cropImageHandler} style={{ marginTop: '20px' }}>
        Crop
      </Button>
      <RepublicSnackBar open={error?.visibility} message={error?.message} severity={'error'} handleClose={closeError} />
    </>
  )
}

export default ImageCropField
