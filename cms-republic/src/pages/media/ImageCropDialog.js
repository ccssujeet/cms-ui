import React, { useState, useRef } from 'react'
import ReactCrop from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import Button from '@mui/material/Button'
import DialogActions from '@mui/material/DialogActions'

const ImageCropDialog = props => {
  const { open, setOpen, image, setImage } = props

  const [crop, setCrop] = useState({ unit: '%', width: 50, aspect: 1 })
  const imageRef = useRef(null)

  const handleClose = () => {
    setOpen(false)
    setCrop({ unit: '%', width: 50, aspect: 1 })
  }

  // // Event handler for when the crop is complete
  // const handleCropComplete = async (crop, pixelCrop) => {
  //   // Do something with the cropped image or coordinates
  //   const croppedImage = imageRef.current
  //   .getCroppedCanvas()
  //   .toDataURL("image/jpeg");
  // }

  const handleCropComplete = () => {
    if (imageRef.current && crop.width && crop.height) {
      const canvas = document.createElement('canvas')
      const scaleX = image.naturalWidth / image.width
      const scaleY = image.naturalHeight / image.height

      const croppedAreaPixels = {
        x: crop.x * scaleX,
        y: crop.y * scaleY,
        width: crop.width * scaleX,
        height: crop.height * scaleY
      }
      canvas.width = croppedAreaPixels.width
      canvas.height = croppedAreaPixels.height
      const ctx = canvas.getContext('2d')

      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        croppedAreaPixels.width,
        croppedAreaPixels.height
      )

      canvas.toBlob(blob => {
        const croppedImage = new File([blob], 'croppedImage.jpeg', { type: 'image/jpeg' })
        setFiles(files => files.map(file => (file.name === image.name ? croppedImage : file)))
        setOpen(false)
      }, 'image/webp')
    }
  }

  const getCroppedImage = (image, pixelCrop) => {
    return new Promise(resolve => {
      const canvas = document.createElement('canvas')
      const scaleX = image.naturalWidth / image.width
      const scaleY = image.naturalHeight / image.height
      const ctx = canvas.getContext('2d')

      canvas.width = pixelCrop.width
      canvas.height = pixelCrop.height

      ctx.drawImage(
        image,
        pixelCrop.x * scaleX,
        pixelCrop.y * scaleY,
        pixelCrop.width * scaleX,
        pixelCrop.height * scaleY,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
      )

      canvas.toBlob(blob => {
        resolve(URL.createObjectURL(blob))
      }, 'image/webp')
    })
  }

  const imageHandleLoad = image => {
    imageRef.current = image
  }

  return (
    <>
      <Dialog maxWidth='lg' open={open} onClose={handleClose}>
        <DialogTitle>Crop Image</DialogTitle>

        <DialogContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            m: 'auto',
            width: 'fit-content'
          }}
        >
          <ReactCrop crop={crop} onChange={c => setCrop(c)}>
            <img alt='crop' src={URL.createObjectURL(image)} onLoad={imageHandleLoad} />
          </ReactCrop>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleCropComplete}>Crop</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ImageCropDialog
