// ** React Imports
import React, { Fragment, useState } from 'react'

// ** Next Import
import Link from 'next/link'
import { v4 as uuid } from 'uuid'

// ** MUI Imports
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import Button from '@mui/material/Button'
import ListItem from '@mui/material/ListItem'
import { styled } from '@mui/material/styles'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import MuiAlert from '@mui/material/Alert'

// ** Third Party Imports
import { useDropzone } from 'react-dropzone'
import { Snackbar } from '@mui/material'
import { IMAGE_SIZE_LIMIT, sanitizeFileName, SIZE_TYPE } from '../../../../utils'
import { RepublicSnackBar } from '../../../common/RepublicSnackBar'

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

const FileUploaderMultiple = props => {
  // ** Props
  const { files, setFiles, selectedImage, editable, setLoading } = props
  const [onDropFailed, setOnDropFailed] = useState(false)

  const [error, setError] = useState({
    visibility: false,
    message: ''
  })

  const closeError = () => {
    setError({ visibility: false, message: '' })
  }

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    maxFiles: 1,
    maxSize: IMAGE_SIZE_LIMIT(1, SIZE_TYPE.MB).value,
    onDrop: async acceptedFiles => {

      if (setLoading) {
        setLoading(true)
      }

      const filesAcceptedAfterCheck = await Promise.all(
        acceptedFiles.map(async file => {
          try {
            // await checkWidthHandler(file) check minimum width is commented as per discussion with Suchi and Mugdha
            const fileName = sanitizeFileName(file?.name)
            const modifiedFile = new File([file], fileName, { type: file?.type ?? 'image/webp' })

            return {
              id: uuid(),
              file: modifiedFile,
              title: '',
              source: '',
              keyword: '',
              caption: '',
              alt: ''
            }
          } catch (error) {
            // setError({ visibility: true, message: `Image width is less than 700 px for ${file?.name}` })
            setError({ visibility: true, message: `Something went wrong, Please try again` })

            return undefined
          }
        })
      )

      setFiles(filesAcceptedAfterCheck.filter(file => file !== undefined))
      if (setLoading) {
        setLoading(false)
      }
    },
    onDropRejected: () => {
      setOnDropFailed(true)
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
    const filtered = files.filter(fileDetails => fileDetails.file.name !== file.name)
    setFiles([...filtered])
  }

  const fileList = files?.map(fileDetails => (
    <ListItem key={fileDetails?.file.name} sx={{ display: 'flex', flexBasis: '20%' }}>
      <div>
        <div>{renderFilePreview(fileDetails?.file)}</div>
        <div>
          <Typography style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', width: '100px' }}>
            {fileDetails?.file.name}
          </Typography>
          <Typography variant='body2'>
            {Math.round(fileDetails?.file.size / 100) / 10 > 1000
              ? `${(Math.round(fileDetails?.file.size / 100) / 10000).toFixed(1)} mb`
              : `${(Math.round(fileDetails?.file.size / 100) / 10).toFixed(1)} kb`}
          </Typography>
        </div>
      </div>
      <IconButton onClick={() => handleRemoveFile(fileDetails?.file)}>
        <Icon icon='mdi:close' fontSize={20} />
      </IconButton>
    </ListItem>
  ))

  const handleRemoveAllFiles = () => {
    setFiles([])
  }

  const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant='filled' {...props} />
  })

  const handleClose = (_, reason) => {
    if (reason === 'clickaway') {
      return
    }

    setOnDropFailed(false)
  }

  return (
    <Fragment>
      {files?.length ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <List
            sx={{
              width: '100%',
              bgcolor: 'background.paper',
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}
          >
            {fileList}
          </List>
          <Button style={{ width: 'fit-content' }} color='error' variant='outlined' onClick={handleRemoveAllFiles}>
            Remove All
          </Button>
        </Box>
      ) : (
        <div {...getRootProps({ className: 'dropzone' })}>
          <input {...getInputProps()} />
          <Box
            sx={{
              display: 'flex',
              flexDirection: ['column', 'column', 'column'],
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5
            }}
          >

            <Img
              sx={{ width: '30%', borderRadius: '8px' }}
              alt='Upload img'
              src={selectedImage || '/images/misc/upload-icon.png'}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', textAlign: ['center', 'center', 'inherit'] }}>
              {editable ? (
                <>
                  <HeadingTypography variant='h6'>Drop files here or click to edit.</HeadingTypography>
                </>
              ) : (
                <>
                  <HeadingTypography variant='h5'>Drop files here or click to upload.</HeadingTypography>
                  <Typography color='textSecondary' sx={{ '& a': { color: 'primary.main', textDecoration: 'none' } }}>
                    Drop files here or click
                    <Link href='/' onClick={e => e.preventDefault()}>
                      {' '}browse {' '}
                    </Link>
                    thorough your machine
                  </Typography>
                </>
              )}
            </Box>
          </Box>
        </div>
      )}

      <Snackbar open={onDropFailed} autoHideDuration={6000} onClose={handleClose}>
        <Alert onClose={handleClose} severity='error' sx={{ width: '100%' }}>
          You can only upload 1 file & maximum size of {IMAGE_SIZE_LIMIT(1, SIZE_TYPE.MB).display}.
        </Alert>
      </Snackbar>

      <RepublicSnackBar open={error?.visibility} message={error?.message} severity={'error'} handleClose={closeError} />
    </Fragment>
  )
}

export default FileUploaderMultiple
