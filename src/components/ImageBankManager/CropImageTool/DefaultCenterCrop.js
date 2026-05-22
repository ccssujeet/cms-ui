import Compressor from 'compressorjs'

export function centerCropImage(image, aspectRatio) {
  return new Promise((resolve, reject) => {
    try {
      const img = new Image()

      img.src = URL.createObjectURL(image)

      img.addEventListener('load', () => {
        const imgWidth = img.width
        const imgHeight = img.height

        let width, height
        if (imgWidth / imgHeight > aspectRatio) {
          width = imgHeight * aspectRatio
          height = imgHeight
        } else {
          width = imgWidth
          height = imgWidth / aspectRatio
        }

        const x = (imgWidth - width) / 2
        const y = (imgHeight - height) / 2

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, x, y, width, height, 0, 0, width, height)

        canvas.toBlob(blob => {
          const croppedImage = new File([blob], image.name, { type: 'image/webp' })
          new Compressor(croppedImage, {
            quality: 1, // 0.6 can also be used, but its not recommended to go below.
            success: compressedResult => {
              const croppedImage = new File([compressedResult], image.name, { type: 'image/webp' })
              resolve(croppedImage)
            }
          })
        }, 'image/jpeg')
      })
    } catch (error) {
      reject(error)
    }
  })
}

export const checkWidthHandler = async file => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const IMAGE_URL = URL.createObjectURL(file)
    img.src = IMAGE_URL
    img.addEventListener('load', () => {
      const imgWidth = img.width
      if (imgWidth < 750) {
        reject('Image width is too small')
      } else {
        resolve('Image width is sufficient')
      }
      URL.revokeObjectURL(IMAGE_URL)
    })

    img.addEventListener('error', () => {
      reject('Error loading the image')
      URL.revokeObjectURL(IMAGE_URL)
    })
  })
}
