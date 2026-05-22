import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  LinearProgress,
  Snackbar,
  TextField,
  Tooltip,
  Typography
} from '@mui/material'

import MuiAlert from '@mui/material/Alert'
import Zoom from '@mui/material/Zoom'

import { Controller, useForm } from 'react-hook-form'
import FileUploaderMultiple from 'src/components/forms/form-elements/file-uploader/FileUploaderMultiple'

// ** Icon Imports
import React, { useEffect, useState } from 'react'
import Icon from 'src/@core/components/icon'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { IMAGE_ASPECT_RATIO, REQUEST_TYPE, UPLOAD_TYPE, USER_ROLE } from 'src/utils/Constants'
import { handleImageDeleteAlert } from '../../helper/alert-message'
import { useAuth } from '../../hooks/useAuth'
import { CHECK_DELETE_IMAGE, UPDATE_IMAGE_DETAILS } from '../../services/http/EndPoints'
import { deleteApiCall, getApiCall } from '../../services/http/HttpClient'
import { getFullImageUrl, IMAGE_SIZE_LIMIT, processAllCenterCrop, SIZE_TYPE, urlToObjectFile } from '../../utils'
import RepublicSpinner from '../common/spinner'
import { centerCropImage } from './CropImageTool/DefaultCenterCrop'
import ImageCropModal from './CropImageTool/ImageCropModal'
import PreviewImageModal from './PreviewImageModal/PreviewImageModal'

const displaySpaceBetween = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
}

const ImageUploadModal = props => {
  // ** Props
  const {
    saveMode,
    getImageBankList,
    isSelective,
    handleConfirm,
    handleClose,
    uploadType,
    files,
    setFiles,
    selectedImage,
    validateOnBulkUpload,
    setValidateOnBulkUpload,
    uploadImageDetailsLoader
  } = props

  // ** Custom hooks
  const { id: userId, role } = useAuth()?.user
  const imageBankTranslation = useTranslation(MODULE?.imageBank)
  const actionTranslation = imageBankTranslation?.action
  const formFieldsTranslation = imageBankTranslation?.formFields
  const upsertTranslation = imageBankTranslation?.upsert

  // ** States
  const [cropImageFile, setCropImageFile] = useState(null)
  const [cropAspectRatio, setCropAspectRatio] = useState(null)
  const [cropObjectId, setCropObjectId] = useState(null)
  const [isProccessDefaultCrop, setIsProccessDefaultCrop] = useState(false)
  const [openSnackBar, setOpenSnackBar] = useState(false)
  const [replacedFilesObject, setReplacedFilesObject] = useState()
  const [previewImage, setPreviewImage] = useState(null)
  const [loading, setLoading] = useState(false)

  // ** Variables
  const initialState = {
    '16_9': null,
    '1_1': null,
    '4_3': null,
    '3_4': null,
    '9_16': null
  }

  const defaultValues = {
    title: selectedImage?.title || "",
    source: selectedImage?.source || "",
    keyword: selectedImage?.keyword || "",
    caption: selectedImage?.caption || "",
    alt: selectedImage?.alt || ""
  }

  const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant='filled' {...props} />
  })

  // ** Methods
  const handleError = () => {
    setOpenSnackBar(true)
  }

  const handleCloseSnackBar = (event, reason) => {
    if (reason === 'clickaway') {
      return
    }

    setOpenSnackBar(false)
  }

  const handleOpenPreview = image => {
    setPreviewImage(image)
  }

  const handleClosePreview = () => {
    setPreviewImage(undefined)
  }

  const processFiles = async files => {
    return await Promise.all(
      files.map(async file => {
        if (!file?.files) {
          file.files = await processAllCenterCrop(file?.file, file?.file?.name)
        }

        return file
      })
    )
  }

  const ImageUploaderActions = ({ render }) => {
    if (render) {
      return (
        <>
          <Button variant='contained' color='error' onClick={handleClosePopup}>
            {actionTranslation?.close}
          </Button>
          <Button
            disabled={!files?.length || uploadImageDetailsLoader}
            type='submit'
            variant='contained'
            color='success'
            sx={{ mr: 5 }}
            onClick={() => {
              if (
                files.every(fileDetails =>

                  // fileDetails?.title && fileDetails?.caption && fileDetails?.keyword && fileDetails?.source
                  fileDetails?.title
                    ? true
                    : false
                )
              ) {

                handleConfirm(REQUEST_TYPE.SAVE)
              } else {
                setValidateOnBulkUpload(true)
              }
            }}
          >
            {actionTranslation?.save}
          </Button>
        </>
      )
    }
  }

  const handleRemoveFile = file => {
    const filtered = files.filter(fileDetails => fileDetails.file.name !== file.name)
    setFiles([...filtered])
    setReplacedFilesObject(initialState)
  }

  const handleSaveFile = (key, value, index, fileDetails) => {
    const updatedDetails = { ...files[index], [key]: value }
    const updatedFiles = files.map(eachFile => (eachFile.id === fileDetails?.id ? updatedDetails : eachFile))
    setFiles(updatedFiles)
  }

  const handleValidationAlertClose = (_, reason) => {
    if (reason === 'clickaway') {
      return
    }
    setValidateOnBulkUpload(false)
  }

  const handleCropImage = (file, aspectRatio, cropObjectId) => {
    setCropImageFile(file)
    setCropAspectRatio(aspectRatio)
    setCropObjectId(cropObjectId)
  }

  const uploadReplacementImage = async (file, imageAspectRatio, objectID = '', originalFileName = '') => {
    const { files: uploadedfiles } = file.target
    setCropObjectId(objectID)

    const isImageSizeExceedsLimitOrNotUploaded =
      uploadedfiles[0]?.size > IMAGE_SIZE_LIMIT(1, SIZE_TYPE.MB).value || uploadedfiles?.length <= 0

    if (isImageSizeExceedsLimitOrNotUploaded) {
      handleError()

      return
    }

    if (objectID) {
      // Image update mode
      setReplacedFilesObject(prevState => {
        return {
          ...prevState,
          [imageAspectRatio.key]: Object.assign(new File([uploadedfiles[0]], uploadedfiles[0].name), {
            aspectRatio: imageAspectRatio.key
          })
        }
      })

      const croppedImage = await centerCropImage(uploadedfiles[0], imageAspectRatio.value)

      setFiles(prevFiles => {
        const updateIndexOfObj = prevFiles.findIndex(eachFile => eachFile.id === objectID)

        const updatedFileGroup = prevFiles?.[updateIndexOfObj]?.files.map(file => {
          if (file.aspectRatio === imageAspectRatio) {
            return {
              ...file,
              file: Object.assign(new File([croppedImage], croppedImage.name), {
                aspectRatio: imageAspectRatio.key,
                new: 'replacement'
              })
            }
          }

          return file
        })

        const updatedDetails = { ...prevFiles[updateIndexOfObj], files: updatedFileGroup }

        return prevFiles.map(eachFile => (eachFile.id === objectID ? updatedDetails : eachFile))
      })
    } else {
      //Image Update part
      const croppedImage = await centerCropImage(uploadedfiles[0], imageAspectRatio.value)
      setReplacedFilesObject(prevState => {
        const replacementFile = Object.assign(new File([croppedImage], originalFileName), {
          aspectRatio: imageAspectRatio.key
        })

        return {
          ...prevState,
          [imageAspectRatio.key]: replacementFile,
          [`${imageAspectRatio.key}_OG`]: uploadedfiles[0]
        }
      })
    }
  }

  const cropModalCloseHandler = () => {
    setCropImageFile(undefined)
    setCropAspectRatio(undefined)
    setCropObjectId(undefined)
  }

  const handleCroppedImageSuccess = (croppedFile, aspectRatio) => {
    if (cropImageFile && !selectedImage) {
      // First time image crop and upload
      const needToUpdateIndex = files.findIndex(eachFile => eachFile.id === cropObjectId)

      const updatedFileGroup = files[needToUpdateIndex].files.map(fileItem => {
        if (fileItem.aspectRatio === aspectRatio) {
          return { ...fileItem, file: croppedFile }
        }

        return fileItem
      })
      const updatedDetails = { ...files[needToUpdateIndex], files: updatedFileGroup }
      const updatedFiles = files.map(eachFile => (eachFile.id === cropObjectId ? updatedDetails : eachFile))
      setFiles(updatedFiles)
    } else if (selectedImage) {
      // Image edit and update part

      const croppedImage = new File([croppedFile], selectedImage.versions[aspectRatio.key].fileName, {
        type: 'image/webp',
        aspectRatio: aspectRatio
      })

      setReplacedFilesObject(prev => {
        return {
          ...prev,
          [aspectRatio.key]: croppedImage
        }
      })
    }
    cropModalCloseHandler()
  }

  const deleteImageFromDBHandler = imageObject => {
    const responseHandler = {
      onResponseSuccess(response) {
        getImageBankList()
      }
    }

    return deleteApiCall(
      UPDATE_IMAGE_DETAILS(imageObject?.id),
      responseHandler,
      {},
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
    )
  }

  const handleClosePopup = () => {
    setReplacedFilesObject(initialState)
    handleClose()
  }

  function handleImageDelete(imageObject) {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (response?.data?.data?.length > 0) {
          setLoading(false)
          const storyList = response?.data?.data
          const anchorTags = storyList.map(story => `<a href=${story.url} target="_blank" >${story.small_heading}</a><br/>`).join(', ')
          const message = `<p>This image is used in the following stories: <br> ${anchorTags} </p>`
          imageObject.deleted_by = userId
          handleClose()
          handleImageDeleteAlert(imageObject, deleteImageFromDBHandler, message)
        } else {
          setLoading(false)
          imageObject.deleted_by = userId
          handleClose()
          handleImageDeleteAlert(imageObject, deleteImageFromDBHandler)
        }
      }
    }

    return getApiCall(
      CHECK_DELETE_IMAGE(imageObject?.id),
      responseHandler,
      {},
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
    )
  }

  // ** Hooks
  useEffect(() => {
    if (files.length > 0 && !isProccessDefaultCrop) {
      setLoading(true)
      processFiles(files)
        .then(processedFiles => {
          setFiles(processedFiles)
          setIsProccessDefaultCrop(true)
          setLoading(false)
        })
        .catch(error => {
          setLoading(false)

          return null
        })
    } else {
      setIsProccessDefaultCrop(false)
      setPreviewImage(undefined)
    }
  }, [files])

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({ defaultValues: defaultValues })

  useEffect(() => {
    if (selectedImage) {
      Object.keys(defaultValues).forEach((key) => {
        setValue(key, selectedImage[key] || "");
      });
    } else {
      Object.keys(defaultValues).forEach((key) => {
        setValue(key, "");
      });
    }
  }, [selectedImage, setValue]);

  useEffect(() => {
    if (!selectedImage && files?.length === 0) {
      setValue('title', '');
      setValue('source', '');
      setValue('keyword', '');
      setValue('caption', '');
      setValue('alt', '');
    }
  }, [selectedImage, files])

  return (
    <Dialog open={saveMode !== undefined} fullScreen onClose={handleClosePopup}>
      <DialogTitle>{upsertTranslation?.[saveMode?.key]?.title}</DialogTitle>
      <DialogContent>
        <Card style={{ height: '100%', overflow: 'scroll' }}>
          <CardContent>
            <IconButton
              size='small'
              onClick={handleClosePopup}
              sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
            >
              <Icon icon='mdi:close' />
            </IconButton>
            {uploadType === UPLOAD_TYPE.IMAGES ? (
              !files?.length ? (
                <FileUploaderMultiple
                  setLoading={setLoading}
                  editable={UPLOAD_TYPE.IMAGE_DETAILS === uploadType}
                  selectedImage={selectedImage?.url}
                  files={files}
                  setFiles={setFiles}
                  uploadType={uploadType}
                />
              ) : (
                files?.map((fileDetails, index) => {
                  return (
                    <Card key={index}>
                      <CardHeader
                        title={fileDetails?.title || fileDetails.file.name}
                        action={
                          <IconButton
                            aria-label='delete'
                            onClick={() => {
                              handleRemoveFile(fileDetails?.file)
                            }}
                          >
                            <Icon icon='mdi:close' />
                          </IconButton>
                        }
                      />
                      <form
                        noValidate
                      >
                        <CardContent>
                          <Grid container spacing={5}>
                            <Grid item xs={12}>
                              <Grid container spacing={1} display={'flex'} flexWrap={'nowrap'} overflow={'auto'}>
                                {fileDetails?.files?.map((image, index) => (
                                  <Grid key={index} item xs={12} sm={4} minWidth={'15%'}>
                                    <Card style={{ height: '100%' }}>
                                      <CardContent style={{ height: '100%' }}>
                                        <Grid
                                          style={{ height: '100%' }}
                                          container
                                          display={'flex'}
                                          justifyContent={'space-between'}
                                          spacing={5}
                                        >
                                          <Grid item xs={12}>
                                            <Grid style={displaySpaceBetween}>
                                              <Typography fontWeight={700}>
                                                {upsertTranslation?.section?.aspectRatio} {image?.aspectRatio?.display}
                                              </Typography>
                                              <Tooltip
                                                TransitionComponent={Zoom}
                                                title={'Crop By ' + image?.aspectRatio?.display}
                                                placement='top'
                                              >
                                                <Button
                                                  onClick={() =>
                                                    handleCropImage(
                                                      replacedFilesObject?.[image?.aspectRatio?.key]
                                                        ? replacedFilesObject?.[image?.aspectRatio?.key]
                                                        : fileDetails?.file,
                                                      image?.aspectRatio,
                                                      fileDetails?.id
                                                    )
                                                  }
                                                >
                                                  <Icon icon={'lucide:crop'}></Icon>
                                                </Button>
                                              </Tooltip>
                                              <Tooltip
                                                TransitionComponent={Zoom}
                                                title={'Upload replacement image ' + image?.aspectRatio?.display}
                                                placement='top'
                                              >
                                                <IconButton color='primary' component='label'>
                                                  <input
                                                    type='file'
                                                    accept='image/*'
                                                    onChange={file =>
                                                      uploadReplacementImage(file, image?.aspectRatio, fileDetails?.id)
                                                    }
                                                    hidden
                                                  />
                                                  <Icon icon={'line-md:upload-loop'}></Icon>
                                                </IconButton>
                                              </Tooltip>
                                            </Grid>
                                            <Tooltip
                                              TransitionComponent={Zoom}
                                              title={'Click to Preview'}
                                              placement='top'
                                            >
                                              <CardMedia
                                                className='image-card'
                                                onClick={() => handleOpenPreview(URL.createObjectURL(image.file))}
                                                sx={{ position: 'relative', height: '100%', cursor: 'pointer' }}
                                              >
                                                <img
                                                  className='hover-opacity'
                                                  src={URL.createObjectURL(image?.file)}
                                                  alt={image?.file?.name}
                                                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                                                />
                                                <div className='image-overlay'></div>
                                              </CardMedia>
                                            </Tooltip>
                                          </Grid>
                                        </Grid>
                                      </CardContent>
                                    </Card>
                                  </Grid>
                                ))}
                              </Grid>
                            </Grid>
                          </Grid>
                        </CardContent>
                        {/* Add file - Input Fields */}
                        <Grid item xs={12} sm={3} md={3}>
                          <Grid container spacing={2}>
                            <Grid item xs={12}>
                              <FormControl fullWidth>
                                <Controller
                                  name='title'
                                  control={control}
                                  rules={{ required: true }}
                                  render={({ field: { value, onChange } }) => (
                                    <TextField
                                      required
                                      value={value}
                                      label={formFieldsTranslation?.title}
                                      onChange={(event) => {
                                        const newValue = event.target.value;
                                        onChange(event); // Update form state
                                        handleSaveFile('title', newValue, index, fileDetails); // Custom function
                                        setValue('alt', newValue); // Update form state
                                      }}
                                      error={Boolean(errors.title)}
                                    />
                                  )}
                                />
                                {errors.title && (
                                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                                )}
                              </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                              <FormControl fullWidth>
                                <Controller
                                  name='source'
                                  control={control}
                                  rules={{ required: false }}
                                  render={({ field: { value, onChange } }) => (
                                    <TextField
                                      value={value}
                                      label={formFieldsTranslation?.source}
                                      onChange={(event) => {
                                        const newValue = event.target.value;
                                        onChange(event);
                                        handleSaveFile('source', newValue, index, fileDetails)
                                      }}
                                      error={Boolean(errors.source)}
                                    />
                                  )}
                                />
                                {errors.source && (
                                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                                )}
                              </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                              <FormControl fullWidth>
                                <Controller
                                  name='caption'
                                  control={control}
                                  rules={{ required: false }}
                                  render={({ field: { value, onChange } }) => (
                                    <TextField
                                      value={value}
                                      label={formFieldsTranslation?.caption}
                                      onChange={(event) => {
                                        const newValue = event.target.value;
                                        onChange(event);
                                        handleSaveFile('caption', newValue, index, fileDetails);
                                      }}
                                      error={Boolean(errors.caption)}
                                    />
                                  )}
                                />
                                {errors.caption && (
                                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                                )}
                              </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                              <FormControl fullWidth>
                                <Controller
                                  name='keyword'
                                  control={control}
                                  rules={{ required: false }}
                                  render={({ field: { value, onChange } }) => (
                                    <TextField
                                      value={value}
                                      label={formFieldsTranslation?.keywords}
                                      onChange={(event) => {
                                        const newValue = event.target.value;
                                        onChange(event);
                                        handleSaveFile('keyword', newValue, index, fileDetails);
                                      }}
                                      error={Boolean(errors.keyword)}
                                    />
                                  )}
                                />
                                {errors.keyword && (
                                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                                )}
                              </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                              <FormControl fullWidth>
                                <Controller
                                  name='alt'
                                  control={control}
                                  rules={{ required: false }}
                                  render={({ field: { value, onChange } }) => (
                                    <TextField
                                      value={value}
                                      label={formFieldsTranslation?.alt}
                                      onChange={(event) => {
                                        const newValue = event.target.value;
                                        onChange(event);
                                        handleSaveFile('alt', newValue, index, fileDetails);
                                      }}
                                      error={Boolean(errors.alt)}
                                    />
                                  )}
                                />
                                {errors.alt && (
                                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                                )}
                              </FormControl>
                            </Grid>
                          </Grid>
                        </Grid>
                      </form>
                    </Card>
                  )
                })
              )
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit(formData => {
                  handleConfirm(REQUEST_TYPE.UPDATE, formData, replacedFilesObject, setReplacedFilesObject)
                })}
              >
                {/* Update Image form */}
                <CardContent>
                  <Grid container spacing={5}>
                    {/* Image version Cards */}
                    <Grid item xs={12}>
                      <Grid container spacing={1} display={'flex'} flexWrap={'nowrap'} overflow={'auto'}>
                        {Object.keys(selectedImage?.versions ?? [])?.length > 1 ? (
                          Object.keys(selectedImage?.versions)
                            .filter(imageKey => imageKey !== 'file')
                            .map((ratio, index) => (
                              <Grid key={index} item xs={12} sm={4} minWidth={'15%'}>
                                <Card style={{ height: '100%' }}>
                                  <CardContent style={{ height: '100%' }}>
                                    <Grid
                                      style={{ height: '100%' }}
                                      container
                                      display={'flex'}
                                      justifyContent={'space-between'}
                                      spacing={5}
                                    >
                                      <Grid item xs={12}>
                                        <Grid style={displaySpaceBetween}>
                                          <Typography fontWeight={700}>
                                            {upsertTranslation?.section?.aspectRatio}
                                            {IMAGE_ASPECT_RATIO?.[ratio]?.display}
                                          </Typography>
                                          <Tooltip
                                            TransitionComponent={Zoom}
                                            title={'Crop By ' + IMAGE_ASPECT_RATIO?.[ratio]?.display}
                                            placement='top'
                                          >
                                            <Button
                                              onClick={async () =>
                                                handleCropImage(
                                                  replacedFilesObject?.[`${ratio}_OG`]
                                                    ? replacedFilesObject?.[`${ratio}_OG`]
                                                    : await urlToObjectFile(getFullImageUrl(selectedImage.filePath)),
                                                  IMAGE_ASPECT_RATIO[ratio],
                                                  selectedImage._id
                                                )
                                              }
                                            >
                                              <Icon icon={'lucide:crop'}></Icon>
                                            </Button>
                                          </Tooltip>
                                          <Tooltip
                                            TransitionComponent={Zoom}
                                            title={'Upload replacement image ' + IMAGE_ASPECT_RATIO?.[ratio]?.display}
                                            placement='top'
                                          >
                                            <IconButton color='primary' component='label'>
                                              <input
                                                type='file'
                                                accept='image/*'
                                                onChange={file =>
                                                  uploadReplacementImage(
                                                    file,
                                                    IMAGE_ASPECT_RATIO[ratio],
                                                    undefined,
                                                    selectedImage.versions[ratio].fileName
                                                  )
                                                }
                                                hidden
                                              />
                                              <Icon icon={'line-md:upload-loop'}></Icon>
                                            </IconButton>
                                          </Tooltip>
                                        </Grid>
                                        <Tooltip TransitionComponent={Zoom} title={'Click to Preview'} placement='top'>
                                          <CardMedia
                                            className='image-card'
                                            onClick={() =>
                                              handleOpenPreview(getFullImageUrl(selectedImage.versions[ratio].filePath))
                                            }
                                            sx={{ position: 'relative', height: '100%', cursor: 'pointer' }}
                                          >
                                            <img
                                              className='hover-opacity'
                                              src={
                                                replacedFilesObject?.[ratio]
                                                  ? URL.createObjectURL(replacedFilesObject?.[ratio])
                                                  : getFullImageUrl(selectedImage.versions[ratio].filePath)
                                              }
                                              alt={selectedImage.versions[ratio]?.fileName}
                                              style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                                            />
                                            <div className='image-overlay'></div>
                                          </CardMedia>
                                        </Tooltip>
                                      </Grid>
                                    </Grid>
                                  </CardContent>
                                </Card>
                              </Grid>
                            ))) : (
                          Object.keys(selectedImage?.versions ?? [])
                            .map((ratio, index) => (
                              <Tooltip key={index} TransitionComponent={Zoom} title={'Click to Preview'} placement='top'>
                                <CardMedia
                                  className='image-card'
                                  onClick={() =>
                                    handleOpenPreview(getFullImageUrl(selectedImage.versions[ratio].filePath))
                                  }
                                  sx={{ position: 'relative', height: '100%', cursor: 'pointer' }}
                                >
                                  <img
                                    className='hover-opacity'
                                    src={
                                      replacedFilesObject?.[ratio]
                                        ? URL.createObjectURL(replacedFilesObject?.[ratio])
                                        : getFullImageUrl(selectedImage.versions[ratio].filePath)
                                    }
                                    alt={selectedImage.versions[ratio]?.fileName}
                                    style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                                  />
                                  <div className='image-overlay'></div>
                                </CardMedia>
                              </Tooltip>
                            )))}
                      </Grid>
                    </Grid>
                  </Grid>
                </CardContent>
                {/*  Form Input Fields */}
                <Grid item xs={8} sm={3} md={3}>
                  <Grid container spacing={5}>
                    {/* Input fields */}
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='title'
                          control={control}
                          rules={{ required: true }}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              required
                              value={value}
                              label={formFieldsTranslation?.title}
                              onChange={onChange}
                              disabled={isSelective}
                              error={Boolean(errors.title)}
                            />
                          )}
                        />
                        {errors.title && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='source'
                          control={control}
                          rules={{ required: false }}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              value={value}
                              label={formFieldsTranslation?.source}
                              onChange={onChange}
                              disabled={isSelective}
                              error={Boolean(errors.source)}
                            />
                          )}
                        />
                        {errors.source && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='keyword'
                          control={control}
                          rules={{ required: false }}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              value={value}
                              label={formFieldsTranslation?.keywords}
                              onChange={onChange}
                              disabled={isSelective}
                              error={Boolean(errors.keyword)}
                            />
                          )}
                        />
                        {errors.keyword && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='caption'
                          control={control}
                          rules={{ required: false }}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              value={value}
                              label={formFieldsTranslation?.caption}
                              onChange={onChange}
                              disabled={isSelective}
                              error={Boolean(errors.caption)}
                            />
                          )}
                        />
                        {errors.caption && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <Controller
                          name='alt'
                          control={control}
                          rules={{ required: false }}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              value={value}
                              label={formFieldsTranslation?.alt}
                              onChange={onChange}
                              disabled={isSelective}
                              error={Boolean(errors.alt)}
                            />
                          )}
                        />
                        {errors.alt && (
                          <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    {/* Update actions buttons */}
                    <Grid item xs={12}>
                      <Grid container spacing={5} display={'flex'} justifyContent={'right'}>
                        <Grid item xs={2}>
                          <Button fullWidth variant='contained' color='error' onClick={handleClosePopup}>
                            {actionTranslation?.close}
                          </Button>
                        </Grid>
                        <Grid item xs={2}>
                          {!isSelective && role !== USER_ROLE.WRITER.key && (
                            <>
                              {loading ? <Grid sx={{ paddingTop: '15px' }}>
                                <LinearProgress />
                              </Grid> : (
                                <Button
                                  fullWidth
                                  disabled={uploadImageDetailsLoader}
                                  variant='contained'
                                  color='secondary'
                                  onClick={() => {
                                    handleImageDelete(selectedImage)
                                  }}
                                >
                                  {actionTranslation?.delete}
                                </Button>
                              )}
                            </>
                          )}
                        </Grid>
                        <Grid item xs={2}>
                          {!isSelective && (
                            <Button
                              type='submit'
                              fullWidth
                              disabled={uploadImageDetailsLoader}
                              variant='contained'
                              color='success'
                            >
                              {actionTranslation?.update}
                            </Button>
                          )}
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </form>
            )}
          </CardContent>
        </Card>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <ImageUploaderActions render={uploadType === UPLOAD_TYPE.IMAGES} />
      </DialogActions>

      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={validateOnBulkUpload}
        autoHideDuration={4000}
        onClose={handleValidationAlertClose}
      >
        <Alert onClose={handleValidationAlertClose} severity='error' sx={{ width: '100%' }}>
          Please fill up all the mandatory details
        </Alert>
      </Snackbar>

      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackBar}
        autoHideDuration={4000}
        onClose={handleCloseSnackBar}
      >
        <Alert onClose={handleCloseSnackBar} severity='error' sx={{ width: '100%' }}>
          Image size exceeds {IMAGE_SIZE_LIMIT.display} limit.
        </Alert>
      </Snackbar>
      <Fade in={uploadImageDetailsLoader} unmountOnExit>
        <LinearProgress />
      </Fade>

      <ImageCropModal
        file={cropImageFile}
        aspectRatio={cropAspectRatio}
        cropModalCloseHandler={cropModalCloseHandler}
        handleCropedImageSuccess={handleCroppedImageSuccess}
      />

      <PreviewImageModal previewImage={previewImage} handleClosePreview={handleClosePreview} />
      <RepublicSpinner open={loading} />
    </Dialog>
  )
}

export default ImageUploadModal
