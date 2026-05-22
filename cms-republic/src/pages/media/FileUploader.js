// ** React Imports
import { Fragment, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import Button from '@mui/material/Button'
import ListItem from '@mui/material/ListItem'
import { styled } from '@mui/material/styles'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'

import ImageCropDialog from 'src/pages/media/ImageCropDialog'

// api import
import { upload } from 'src/services/api/media'

// Styled component for the upload image inside the dropzone area
const Img = styled('img')(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    marginRight: theme.spacing(10)
  },
  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(4)
  },
  [theme.breakpoints.down('sm')]: {
    width: 250
  }
}))

// Styled component for the heading inside the dropzone area
const HeadingTypography = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(5),
  [theme.breakpoints.down('sm')]: {
    marginBottom: theme.spacing(4)
  }
}))

const FileUploader = () => {
  // ** State
  const [files, setFiles] = useState([])

  const [open, setOpen] = useState(false)
  const [image, setImage] = useState(null)
  const [crop, setCrop] = useState({ unit: '%', width: 50, aspect: 1 })

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 2,
    maxSize: 500000,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => Object.assign(file)))
      setOpen(true)
      setImage(acceptedFiles[0])
    },
    onDropRejected: () => {
      toast.error('You can only upload  files & maximum size of 500 KB.', {
        duration: 2000
      })
    }
  })

  const renderFilePreview = file => {
    if (file?.type?.startsWith('image')) {
      return <img width={38} height={38} alt={file.name} src={URL.createObjectURL(file)} />
    } else {
      return <Icon icon='mdi:file-document-outline' />
    }
  }

  const handleRemoveFile = file => {
    const uploadedFiles = files
    const filtered = uploadedFiles.filter(i => i.name !== file.name)
    setFiles([...filtered])
  }

  const fileList = files.map(file => (
    <ListItem key={file.name}>
      <div className='file-details'>
        <div className='file-preview'>{renderFilePreview(file)}</div>
        <div>
          <Typography className='file-name'>{file.name}</Typography>
          <Typography className='file-size' variant='body2'>
            {Math.round(file.size / 100) / 10 > 1000
              ? `${(Math.round(file.size / 100) / 10000).toFixed(1)} mb`
              : `${(Math.round(file.size / 100) / 10).toFixed(1)} kb`}
          </Typography>
        </div>
      </div>
      <Button onClick={() => handleEditFile(file)}>Edit</Button>
      <IconButton onClick={() => handleRemoveFile(file)}>
        <Icon icon='mdi:close' fontSize={20} />
      </IconButton>
    </ListItem>
  ))

  const handleRemoveAllFiles = () => {
    setFiles([])
  }

  const handleUploadAllFiles = async () => {
    try {
      const uploadPromises = files.map(image => {
        const formData = new FormData()
        formData.append('file', image)
        formData.append('caption', 'caption')
        formData.append('name', 'caption')

        return upload(formData)
      })

      // Execute all upload promises concurrently
      const responses = await Promise.all(uploadPromises)

      // Handle the upload responses
      responses.forEach((response, index) => {})

      setFiles([])

      // Show success toast
      toast.success('All files uploaded successfully')
    } catch (error) {
      // Handle the error here, e.g., show an error message to the user
      toast.error('Upload failed')
    }
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleEditFile = file => {
    setOpen(true)
    setImage(file)
  }

  const handleCropImage = async (file, croppedImage) => {
    const updatedFiles = files.map(f => (f.name === file.name ? croppedImage : f))
    setFiles(updatedFiles)
    setOpen(false)
  }

  return (
    <Fragment>
      <Card>
        <CardHeader title='Upload Image'></CardHeader>
        <CardContent>
          <div {...getRootProps({ className: 'dropzone' })}>
            <input {...getInputProps()} />
            <Box sx={{ display: 'flex', flexDirection: ['column', 'column', 'row'], alignItems: 'center' }}>
              <Img width={300} alt='Upload img' src='/images/misc/upload.png' />
              <Box sx={{ display: 'flex', flexDirection: 'column', textAlign: ['center', 'center', 'inherit'] }}>
                <HeadingTypography variant='h5'>Drop files here or click to upload.</HeadingTypography>
                <Typography color='textSecondary'>Allowed *.jpeg, *.jpg, *.png, *.gif</Typography>
                <Typography color='textSecondary'>Max 2 files and max size of 2 MB</Typography>
              </Box>
            </Box>
          </div>
          {files?.length ? (
            <Fragment>
              <ImageCropDialog
                open={open}
                setOpen={setOpen}
                image={image}
                setImage={setImage}
                files={files}
                setFiles={setFiles}
                onCropImage={handleCropImage}
              />
              <List>{fileList}</List>
              <div className='buttons'>
                <Button color='error' variant='outlined' onClick={handleRemoveAllFiles}>
                  Remove All
                </Button>
                <Button variant='contained' onClick={handleUploadAllFiles}>
                  Upload Files
                </Button>
              </div>
            </Fragment>
          ) : null}
        </CardContent>
      </Card>
    </Fragment>
  )
}

export default FileUploader
