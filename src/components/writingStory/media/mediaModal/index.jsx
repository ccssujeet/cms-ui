import {
  AppBar,
  Button,
  Card,
  CardActions,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Toolbar
} from '@mui/material'
import { Transition } from '../../utils'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { ListJWPVideos } from '../jwpVideoListing'
import { useEffect, useState } from 'react'
import ImageBankManager from 'src/components/ImageBankManager'
import { IMAGE_BANK_ACTIONS, IMAGE_BANK_MODE, IMAGE_TYPE_OPTIONS } from 'src/components/ImageBankManager/constants'
import { display } from '@mui/system'
import FileBankManager from 'src/components/FileBankManager'

export const MediaModalModeType = {
  IMAGEWITHOUTVARIANT: {
    key: 'imageWithoutVariant',
    type: 'IMAGEWITHOUTVARIANT',
    display: 'Image Without Variant'
  },
  IMAGE: {
    key: 'image',
    type: 'IMAGE',
    display: 'Image'
  },
  IMAGES: {
    key: 'images',
    type: 'IMAGES',
    display: 'Images'
  },
  VIDEO: {
    key: 'video',
    type: 'VIDEO',
    display: 'Video'
  },
  VIDEOS: {
    key: 'videos',
    type: 'VIDEOS',
    display: 'Videos'
  },
  FILE: {
    key: 'file',
    type: 'file',
    display: 'file'
  },
  FILES: {
    key: 'files',
    type: 'files',
    display: 'files'
  }
}

export const MediaModal = props => {

  // ** Props
  const {
    mode,
    handleClose,
    pickedMedia,
    setPickedMedia,
    handleUpload,
    imageTypeOptions = Object.values(IMAGE_TYPE_OPTIONS),
    allowedAction = Object.values(IMAGE_BANK_ACTIONS)
  } = props

  // ** States
  const [pickedImage, setPickedImage] = useState()
  const [pickedImages, setPickedImages] = useState()
  const [pickedVideo, setPickedVideo] = useState()
  const [pickedVideos, setPickedVideos] = useState()
  const [pickedFile,setPickedFile] = useState()
  const [pickedFiles,setPickedFiles] = useState()

  // ** Methods
  const handleModalClose = () => {
    handleClose()
  }

  // ** Hooks
  useEffect(() => {
    if (pickedImage && setPickedMedia) {
      setPickedMedia(prevValue => ({ ...prevValue, image: pickedImage }))
    }
  }, [pickedImage])

  useEffect(() => {
    if (pickedImages && setPickedMedia) {
      setPickedMedia(prevValue => ({ ...prevValue, images: pickedImages }))
    }
  }, [pickedImages])

  useEffect(() => {
    if (pickedVideo && setPickedMedia) {
      setPickedMedia(prevValue => ({ ...prevValue, video: pickedVideo }))
    }
  }, [pickedVideo])

  useEffect(() => {
    if (pickedVideos && setPickedMedia) {
      setPickedMedia(prevValue => ({ ...prevValue, videos: pickedVideos }))
    }
  }, [pickedVideos])

  useEffect(() => {
    if (pickedFile && setPickedMedia) {
      setPickedMedia(prevValue => ({ ...prevValue, file: pickedFile }))
    }
  }, [pickedFile])

  useEffect(() => {
    if (pickedFile && setPickedMedia) {
      setPickedMedia(prevValue => ({ ...prevValue, files: pickedFiles }))
    }
  }, [pickedFiles])

  const ImageBankCustomFooter = () => {
    return (
      <Button
        color='secondary'
        size='large'
        disabled={
          !pickedMedia?.[mode?.key] || (Array.isArray(pickedMedia?.[mode?.key]) && !pickedMedia?.[mode?.key].length)
        }
        variant='contained'
        sx={{ alignSelf: 'end' }}
        onClick={() => {
          handleUpload(mode, pickedMedia)
        }}
      >
        Upload
      </Button>
    )
  }

  return (
    <Dialog fullScreen open={mode} onClose={handleModalClose} TransitionComponent={Transition}>
      <AppBar sx={{ position: 'relative' }}>
        <Toolbar>
          {mode && (
            <DialogTitle sx={{ color: 'white' }}>
              {`Select ${mode.display}`}
              <IconButton
                size='small'
                onClick={handleModalClose}
                sx={{ position: 'absolute', right: '1rem', top: '1rem', color: 'white' }}
              >
                <Icon icon='mdi:close' />
              </IconButton>
            </DialogTitle>
          )}
        </Toolbar>
      </AppBar>

      <DialogContent>
        <Card>
          <CardContent>
            {mode === MediaModalModeType.IMAGE || mode === MediaModalModeType.IMAGES ? (
              <ImageBankManager
                multiple={mode === MediaModalModeType.IMAGES}
                mode={IMAGE_BANK_MODE.SELECTION}
                pickedImage={pickedMedia?.[mode.key]}
                pickedImages={pickedMedia?.[mode.key]}
                setPickedImage={setPickedImage}
                setPickedImages={setPickedImages}
                customFooter={<></>}
                imageTypeOptions={imageTypeOptions}
                allowedAction={allowedAction}
              />
            ) : mode === MediaModalModeType.VIDEO || mode === MediaModalModeType.VIDEOS ? (
              <ListJWPVideos
                multiple={mode === MediaModalModeType.VIDEOS}
                pickedVideo={pickedMedia?.[mode.key]}
                pickedVideos={pickedMedia?.[mode.key]}
                setPickedVideo={setPickedVideo}
                setPickedVideos={setPickedVideos}
                customFooter={<></>}
              />
            ) :  mode === MediaModalModeType.FILE || mode === MediaModalModeType.FILES ? (
              <FileBankManager
                multiple={mode === MediaModalModeType.FILES}
                pickedFile={pickedMedia?.[mode.key]}
                pickedFiles={pickedMedia?.[mode.key]}
                setPickedFile={setPickedFile}
                setPickedFiles={setPickedFiles}
                selectable={true} 
                customFooter={<></>}
              />

              )  : null }
          </CardContent>

          <CardActions style={{ position: 'relative' }}>
            <Grid
              style={{ position: 'fixed', bottom: '30px', right: '30px' }}
              display={'flex'}
              justifyContent={'flex-end'}
              container
              width={'fit-content'}
            >
              <Grid item xs={12}>
                <ImageBankCustomFooter />
              </Grid>
            </Grid>
          </CardActions>
        </Card>
      </DialogContent>
    </Dialog>
  )
}
