import {
  Button,
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  TextField,
  Tooltip,
} from '@mui/material';
import Zoom from '@mui/material/Zoom';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

// ** Icon Imports
import Icon from 'src/@core/components/icon';
import FileUploaderMultiple from 'src/components/forms/form-elements/file-uploader/FileUploaderMultiple';
import PreviewImageModal from './PreviewImageModal/PreviewImageModal';
import { useTranslation } from 'src/translations/useTranslate';
import { MODULE } from 'src/translations/constants';
import { upload } from 'src/services/api/media';

const GIFUploadModal = props => {

  // ** Props
  const {
    handleClose,
    selectedImage,
    uploadImageType,
    setUploadImageType,
    getImageBankList,
    ratioState,
  } = props;

  // ** Custom hooks
  const imageBankTranslation = useTranslation(MODULE?.imageBank);
  const formFieldsTranslation = imageBankTranslation?.formFields;

  // ** States
  const [previewImage, setPreviewImage] = useState(undefined);

  const [GIFratios, setGIFratios] = useState({});

  const [formValues, setFormValues] = useState({
    title: '',
    source: '',
    keyword: '',
    caption: '',
    alt: '',
  });

  const defaultValues = {
    title: selectedImage?.title || "",
    source: selectedImage?.source || "",
    keyword: selectedImage?.keyword || "",
    caption: selectedImage?.caption || "",
    alt: selectedImage?.alt || ""
  };

  // ** Methods
  const handleOpenPreview = image => {
    setPreviewImage(image);
  };

  const handleClosePreview = () => {
    setPreviewImage(undefined);
  };

  const handleClosePopup = () => {
    handleClose();
    setFormValues({
      title: '',
      source: '',
      keyword: '',
      caption: '',
      alt: '',
    });
    setUploadImageType(undefined);
    setGIFratios({});
  };

  // ** Hooks
  useEffect(() => { }, []);

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    register,
    setError,
    clearErrors,
  } = useForm({ defaultValues: defaultValues });

  const handleFileChange = (ratio, files) => {
    setGIFratios(prev => ({
      ...prev,
      [ratio]: files?.[0] || null
    }));

    if (files?.[0]) {
      clearErrors(`ratio_${ratio}`);
    } else {
      setError(`ratio_${ratio}`, { type: 'manual', message: `${ratio} GIF is required` });
    }
  };

  const onSubmit = async () => {
    let hasError = false;
    for (const ratio of Object.keys(ratioState)) {
      if (!GIFratios[ratio]) {
        setError(`ratio_${ratio}`, { type: 'manual', message: `${ratio} GIF is required` });
        hasError = true;
      }
    }

    if (hasError || Object.values(errors).length > 0) {

      return;
    }

    const formData = new FormData();
    for (const [ratio, file] of Object.entries(GIFratios)) {
      if (file && ratio != 'file') {
        formData.append(ratio, file?.file);
      }
    }
    try {
      formData.append('file', GIFratios?.[Object.keys(GIFratios)[0]]?.file);
      formData.append('title', formValues?.title);
      formData.append('source', formValues?.source);
      formData.append('caption', formValues?.caption);
      formData.append('keyword', formValues?.keyword);
      formData.append('alt', formValues?.alt || formValues?.title);
      formData.append('imageType', uploadImageType);
      const response = await upload(formData);
      handleClosePopup();
      getImageBankList();
      toast.success('Uploaded successfully');
    } catch (error) {
      console.error('Error uploading images:', error);
    }
  };

  return (
    <Dialog open={uploadImageType !== undefined} fullScreen onClose={handleClosePopup}>
      <DialogTitle>Upload Image</DialogTitle>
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

            <Grid container spacing={2}>
              {Object.keys(ratioState).map((ratio, index) => (
                <Grid style={{ marginBottom: 30 }} item xs={12} sm={6} md={4} key={index}>
                  <Card>
                    <CardHeader title={`Upload ${ratio} Image`} />
                    <CardContent>
                      <Grid
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                        sx={{ width: '100%', height: '100%' }}
                      >
                        {GIFratios?.[ratio] ? (
                          <>
                            <Grid container direction="row" justifyContent="center" alignItems="flex-start">
                              <Tooltip
                                TransitionComponent={Zoom}
                                title={'Click to Preview'}
                                placement="top"
                              >
                                <Button onClick={() => handleOpenPreview(URL.createObjectURL(GIFratios[ratio].file))}>
                                  <img
                                    src={URL.createObjectURL(GIFratios[ratio].file)}
                                    style={{
                                      display: 'block', // Ensures the image is treated as a block-level element for centering
                                      height: '200px', // Set a fixed height, adjust according to your needs
                                      width: 'auto', // Maintains the aspect ratio
                                      objectFit: 'contain', // Ensures the image fits within the height and width constraints
                                      margin: '0 auto', // Horizontally center the image
                                    }}
                                  />
                                </Button>
                              </Tooltip>
                              <IconButton
                                size="small"
                                onClick={() => handleFileChange(ratio, null)}
                                sx={{
                                  margin: 1,
                                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                }}
                              >
                                <Icon icon="mdi:close" />
                              </IconButton>
                            </Grid>
                          </>
                        ) : (
                          <FileUploaderMultiple
                            files={GIFratios?.[ratio] ? [GIFratios[ratio]] : []}
                            setFiles={(files) => handleFileChange(ratio, files)}
                            accept="image/gif"
                          />
                        )}
                        {errors[`ratio_${ratio}`] && (
                          <span style={{ color: 'red' }}>{errors[`ratio_${ratio}`].message}</span>
                        )}
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Grid item xs={12} sm={3} md={3}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    {...register('title', { required: true })}
                    value={formValues.title}
                    label={formFieldsTranslation?.title}
                    onChange={event => {
                      const newValue = event.target.value;
                      setFormValues(prevValues => ({
                        ...prevValues,
                        title: newValue,
                        alt: newValue,
                      }));
                      setValue('alt', newValue);
                    }}
                    error={!!errors.title}
                    helperText={errors.title && "Title is required"}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    {...register('source', { required: true })}
                    value={formValues.source}
                    label={formFieldsTranslation?.source}
                    onChange={event => {
                      const newValue = event.target.value;
                      setFormValues(prevValues => ({
                        ...prevValues,
                        source: newValue,
                      }));
                    }}
                    error={!!errors.source}
                    helperText={errors.source && "Source is required"}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    {...register('keyword', { required: true })}
                    value={formValues.keyword}
                    label={formFieldsTranslation?.keywords}
                    onChange={event => {
                      const newValue = event.target.value;
                      setFormValues(prevValues => ({
                        ...prevValues,
                        keyword: newValue,
                      }));
                    }}
                    error={!!errors.keyword}
                    helperText={errors.keyword && "Keyword is required"}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    {...register('caption', { required: true })}
                    value={formValues.caption}
                    label={formFieldsTranslation?.caption}
                    onChange={event => {
                      const newValue = event.target.value;
                      setFormValues(prevValues => ({
                        ...prevValues,
                        caption: newValue,
                      }));
                    }}
                    error={!!errors.caption}
                    helperText={errors.caption && "Caption is required"}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    {...register('alt', { required: true })}
                    name='alt'
                    value={formValues.alt}
                    label={formFieldsTranslation?.alt}
                    onChange={event => {
                      const newValue = event.target.value;
                      setFormValues(prevValues => ({
                        ...prevValues,
                        alt: newValue,
                      }));
                    }}
                    error={!!errors.alt}
                    helperText={errors.alt && "Alternative text is required"}
                  />
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit(onSubmit)}
          sx={{ mt: 2 }}
        >
          Submit
        </Button>
      </DialogActions>
      <PreviewImageModal previewImage={previewImage} handleClosePreview={handleClosePreview} />
    </Dialog>
  );
};

export default GIFUploadModal;
