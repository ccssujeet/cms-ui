import React, { useState, useEffect } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, Grid, TextField, IconButton, Typography, Autocomplete } from '@mui/material';
import { IMAGEKIT_BASE_URL, REQUEST_TYPE } from 'src/utils/Constants';
import Icon from 'src/@core/components/icon';
import { PhotoCamera, Movie, ClosedCaption } from '@mui/icons-material';
import CopyToClipboardButton from '../common/copyButton/CopyToClipboardButton';
import { deactivatedLabel } from 'src/utils';
import { useAuth } from 'src/hooks/useAuth';
import { useAxios } from 'src/hooks/useAxios';
import { GET_TAGS } from 'src/services/http/EndPoints';

const VideoUploadDialog = ({ open, onClose, onUpload, mode = REQUEST_TYPE.SAVE, existingVideoDetails = null }) => {
    const [fileDetails, setFileDetails] = useState({
        videoFile: null,
        thumbnailFile: null,
        title: '',
        source: '',
        description: '',
        tags: [],
    });
    const { domain: language, role, id: userId } = useAuth()?.user
    const { response: tags } = useAxios(GET_TAGS(language))

    // Handle file selection for both video and thumbnail
    const handleFileChange = (event, type) => {
        const file = event.target.files[0];
        if (file) {
            setFileDetails((prevDetails) => ({
                ...prevDetails,
                [type]: file, // Update either 'videoFile' or 'thumbnailFile' based on the type
                ...(type === 'videoFile' && { title: file.name?.split('.')?.[0] }), // Set title if it's a video
            }));
        }
    };

    // Handle text field changes
    const handleChange = (e) => {
        setFileDetails({
            ...fileDetails,
            [e.target.name]: e.target.value,
        });
    };

    const closeAndresetForm = () => {
        setFileDetails({
            videoFile: null,
            thumbnailFile: null,
            title: '',
            source: '',
            description: '',
            tags: [],
        });
        onClose();
    };

    // Handle upload button click
    const handleUpload = () => {
        if (mode === REQUEST_TYPE.SAVE && !fileDetails.videoFile) {
            alert('Please select a video file before uploading.');

            return;
        }
        onUpload(fileDetails); // Pass file details to the parent handler
        // Clear the form and close the dialog
        closeAndresetForm();
    };

    // Populate form with existing data if in 'update' mode
    useEffect(() => {
        if (mode === REQUEST_TYPE.UPDATE && existingVideoDetails) {
            setFileDetails({
                ...fileDetails,
                title: existingVideoDetails.title,
                description: existingVideoDetails.description,
                tags: existingVideoDetails.tags || [],
                source: existingVideoDetails.source,
            });
        }else if(mode === REQUEST_TYPE.SAVE){
            setFileDetails({})
        }
    }, [mode, existingVideoDetails]);

    return (
        <Dialog open={open} onClose={closeAndresetForm} fullScreen>
            <Grid container alignItems="center">
                <DialogTitle>{mode === REQUEST_TYPE.SAVE ? 'Upload Video' : 'Update Video'}</DialogTitle>
                {mode == REQUEST_TYPE.UPDATE && <Typography variant="body1">Video Id: {existingVideoDetails?.mediaId}</Typography>}
                <CopyToClipboardButton textToCopy={existingVideoDetails?.mediaId} toolTiptitle={'Click to copy video Id'} />
                <Grid display={'flex'} flexDirection={'row'} gap={5} alignItems={'center'}>
                    {/* Show created By  */}
                    {existingVideoDetails?.createdBy && (
                        <Typography variant="body2">
                            Created By: {existingVideoDetails.createdBy?.firstName} {existingVideoDetails.createdBy?.lastName}
                        </Typography>
                    )}
                    {/* Show Updated By */}
                    {existingVideoDetails?.updatedBy && (
                        <Typography variant="body2">
                            Updated By: {existingVideoDetails.updatedBy?.firstName} {existingVideoDetails.updatedBy?.lastName}
                        </Typography>
                    )}
                </Grid>
            </Grid>
            <DialogContent>
                <IconButton
                    size='small'
                    onClick={closeAndresetForm}
                    sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
                >
                    <Icon icon='mdi:close' />
                </IconButton>
                <Grid container spacing={2} alignItems="center">
                    <Grid container xs={12} gap={5}>
                        {mode === REQUEST_TYPE.SAVE && (
                            <Grid item xs={4}>
                                <label htmlFor="video-upload">
                                    <input
                                        style={{ display: 'none' }}
                                        id="video-upload"
                                        type="file"
                                        accept="video/*"
                                        onChange={(e) => handleFileChange(e, 'videoFile')}
                                    />
                                    <Button variant="contained" component="span" startIcon={<Movie />} fullWidth>
                                        Select Video
                                    </Button>
                                </label>
                                {fileDetails.videoFile && (
                                    <Typography variant="body2" sx={{ mt: 2 }}>
                                        Selected Video: {fileDetails.videoFile.name}
                                    </Typography>
                                )}
                            </Grid>
                        )}

                        {mode === REQUEST_TYPE.UPDATE && existingVideoDetails?.path && (
                            <Grid item xs={4}>
                                <video
                                    src={`${IMAGEKIT_BASE_URL + existingVideoDetails.path}`}
                                    type="video/mp4"
                                    width="100%"
                                    style={{ width: '100%', aspectRatio: '16 / 9' }}
                                    controls
                                />
                            </Grid>
                        )}

                        <Grid item xs={4}>
                            <label htmlFor="thumbnail-upload">
                                <input
                                    style={{ display: 'none' }}
                                    id="thumbnail-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, 'thumbnailFile')}
                                />
                                <Button variant="contained" component="span" startIcon={<PhotoCamera />} fullWidth>
                                    Select Thumbnail
                                </Button>
                            </label>
                            {fileDetails.thumbnailFile && (
                                <Typography variant="body2" sx={{ mt: 2 }}>
                                    Selected Thumbnail: {fileDetails.thumbnailFile.name}
                                </Typography>
                            )}

                            {mode === REQUEST_TYPE.UPDATE && existingVideoDetails?.thumbnail && (
                                <Grid item xs={6}>
                                    <Typography variant="subtitle1" sx={{ mt: 2 }}>
                                        Current Thumbnail:
                                    </Typography>
                                    <img
                                        src={`${IMAGEKIT_BASE_URL + existingVideoDetails.thumbnail}`}
                                        alt="Thumbnail"
                                        style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '10px' }}
                                    />
                                </Grid>
                            )}
                        </Grid>

                        <Grid item xs={3}>
                            {mode === REQUEST_TYPE.SAVE && (
                                <label htmlFor="defaultSubtitle">
                                    <input
                                        style={{ display: 'none' }}
                                        id="defaultSubtitle"
                                        type="file"
                                        accept=".srt"
                                        onChange={(e) => handleFileChange(e, 'defaultSubtitle')}
                                    />
                                    <Button variant="contained" component="span" startIcon={<ClosedCaption />} fullWidth>
                                        Select srt
                                    </Button>
                                </label>
                            )}

                            {fileDetails.defaultSubtitle && (
                                <Typography variant="body2" sx={{ mt: 2 }}>
                                    Selected srt: {fileDetails.defaultSubtitle.name}
                                </Typography>
                            )}
                            {mode === REQUEST_TYPE.UPDATE && existingVideoDetails?.defaultSubtitle && (
                                <Grid item xs={6}>
                                    <Typography variant="subtitle1" sx={{ mt: 2 }}>
                                        Current Subtitle: {existingVideoDetails?.defaultSubtitle}
                                    </Typography>

                                </Grid>
                            )}
                        </Grid>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="Title"
                            name="title"
                            value={fileDetails.title}
                            onChange={handleChange}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="description"
                            name="description"
                            value={fileDetails.description}
                            onChange={handleChange}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="Source"
                            name="source"
                            value={fileDetails.source}
                            onChange={handleChange}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Autocomplete
                            multiple
                            fullWidth
                            disableCloseOnSelect
                            getOptionDisabled={tagId =>
                                tags?.data?.findIndex(eachTag => eachTag?._id === tagId && eachTag?.isActive) === -1
                            }
                            value={fileDetails?.tags || []}
                            options={tags?.data?.map(eachTag => eachTag?._id) ?? []}
                            getOptionLabel={tagId => tags?.data?.find(eachTag => eachTag?._id === tagId)?.name ?? ''}
                            renderOption={(props, tagId) => {
                                const selectedTag = tags?.data?.find(eachTag => eachTag?._id === tagId)

                                return (
                                    <li {...props} key={selectedTag?._id}>
                                        {deactivatedLabel(selectedTag?.name, selectedTag?.isActive)}
                                    </li>
                                )
                            }}
                            renderInput={params => (
                                <TextField
                                    {...params}
                                    label={'Select Tags'}
                                />
                            )}
                            onChange={(_, tagsId) => {
                                const selectedTags = tags?.data?.filter(eachTag => tagsId?.includes(eachTag?._id))?.map((eachItem) => eachItem?._id)
                                setFileDetails({
                                    ...fileDetails,
                                    tags: selectedTags,
                                })
                            }}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions>
                <Button onClick={closeAndresetForm} color="secondary">
                    Cancel
                </Button>
                <Button onClick={handleUpload} color="primary" variant="contained">
                    {mode === REQUEST_TYPE.SAVE ? 'Upload' : 'Update'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default VideoUploadDialog;
