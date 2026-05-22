import { useEffect, useRef, useState } from 'react'
import { centerCrop, makeAspectCrop } from 'react-image-crop'
import { createImageFileName } from 'src/utils'
import Compressor from 'compressorjs'

function centerAspectCrop(
  mediaWidth,
  mediaHeight,
  aspect,
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  );
}

const useImageCropField = props => {
  // ** props
  const { file, aspectRatio, handleCropedImageSuccess, imageURL, imageName } = props

  // ** ref
  const imageRef = useRef(null)
  const canvasRef = useRef(null)

  // ** states
  const [src, setSrc] = useState(null)
  const [cropedFileImage, setCropedFileImage] = useState(null)
  const [crop, setCrop] = useState()

  const [error, setError] = useState({
    visibility: false,
    message: ''
  })

  const closeError = () => {
    setError({ visibility: false, message: '' })
  }

  const onImageLoaded = image => {
    imageRef.current = image
  }

  const onLoad = async img => {
    imageRef.current = img.target

    if (aspectRatio?.value) {
      const { width, height } = img.currentTarget;
      const cropDefault = centerAspectCrop(width, height, aspectRatio?.value)
      setCrop(cropDefault);
      await makeCropCompleteOnCanvas(cropDefault)
    }
  }

  const cropImageHandler = async () => {
    try {
      handleCropedImageSuccess(cropedFileImage, aspectRatio)
    } catch (error) {
      setError({
        visibility: true,
        message: `Something went wrong, Please try again`
      })
    }
  }

  const onCropComplete = async crop => {
    await makeCropCompleteOnCanvas(crop)
  }

  const onCropChange = crop => {
    setCropedFileImage(null)
    setCrop(crop)
  }

  const makeCropCompleteOnCanvas = async crop => {
    if (imageRef.current && crop.width && crop.height) {
      getCroppedImg(imageRef.current, crop, createImageFileName(file?.name ?? imageName, aspectRatio?.key)).then(
        imageObjectFile => {
          setCropedFileImage(imageObjectFile)
        }
      )
    }
  }

  const getCroppedImg = async (image, crop, fileName, quality = 0.5) => {
    const canvas = canvasRef.current
    const scaleXForPreview = image.naturalWidth / image.width
    const scaleYForPreview = image.naturalHeight / image.height
    canvas.width = crop.width
    canvas.height = crop.height
    const ctxForPreview = canvas.getContext('2d')

    // ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    ctxForPreview.imageSmoothingQuality = 'high'

    ctxForPreview.drawImage(
      image,
      crop.x * scaleXForPreview,
      crop.y * scaleYForPreview,
      crop.width * scaleXForPreview,
      crop.height * scaleYForPreview,
      0,
      0,
      crop.width,
      crop.height
    )

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const offscreen = new OffscreenCanvas(
      crop.width * scaleX,
      crop.height * scaleY,
    );
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
      throw new Error("No 2d context");
    }

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      offscreen.width,
      offscreen.height,
    );

    const blob = await offscreen.convertToBlob({
      type: "image/webp", quality: 1
    });

    const croppedImage = new File([blob], fileName, { type: 'image/webp', lastModified: new Date().getTime() })

    return new Promise((resolve, reject) => {
      new Compressor(croppedImage, {
        quality: 1, // Adjust this if needed
        success: (compressedResult) => {
          const compressedImage = new File([compressedResult], fileName, { type: 'image/webp' });

          const modifiedFile = Object.assign(compressedImage, {
            aspectRatio: aspectRatio?.key
          })
          resolve(modifiedFile)
        }
      })
    })
  }

  useEffect(() => {
    if (!file) {
      const img = new Image()

      img.src = imageURL

      // img.crossOrigin = 'Anonymous'
      img.onload = () => {
        setSrc(imageURL)
      }
    } else {
      const reader = new FileReader()
      reader.addEventListener('load', () => {
        setSrc(reader.result)
      })
      reader.readAsDataURL(file)
    }
  }, [file])

  return {
    setError,
    error,
    closeError,

    cropImageHandler,
    onImageLoaded,
    onCropComplete,
    onCropChange,
    onLoad,

    src,
    crop,
    canvasRef,

    cropedFileImage
  }
}

export default useImageCropField
