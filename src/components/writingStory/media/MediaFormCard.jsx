import CancelIcon from '@mui/icons-material/Cancel'
import { Card, CardHeader, FormControl, FormHelperText, Grid, IconButton, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material'
import { Controller } from 'react-hook-form'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'
import { filterDescription, generateAspectRatioImageURL, getFullImageUrl, getWordAndCharaterCount } from 'src/utils'
import CropButton from '../../common/button/CropButton'
import { STORY_TYPE } from 'src/utils/Constants'

const MediaFormCard = props => {
  // ** Props
  const {
    index,
    control,
    errors,
    watch,
    eachMediaDetails,
    mediaPageConfig,
    cropImageHandler,
    onPickedImagesMediaChange,
    handleMediaRemove,
    translation: storyWritingTranslation,
    storyType
  } = props

  // ** Variables
  const sectionTranslation = storyWritingTranslation?.section
  const formFieldsTranslation = storyWritingTranslation?.formFields

  // ** Methods
  const getImageUrl = (mediaDetails, aspectRatio) => {
    if (mediaDetails?.file instanceof Blob || mediaDetails?.file instanceof File) {
      let file = mediaDetails?.file
      let fileName = file.name

      // Allowed characters: letters, numbers, dots, dashes, underscores
      const validNameRegex = /^[a-zA-Z0-9._-]+$/

      if (!validNameRegex.test(fileName)) {

        // Auto-clean filename
        const cleanedFileName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_')

        // Create a new File with cleaned name (preserving content/type)
        file = new File([file], cleanedFileName, { type: file.type })

        // Replace original file reference
        mediaDetails.file = file
      }

      return URL.createObjectURL(file)
    } else {
      if (storyType === STORY_TYPE.GALLERY.value) {
        return getFullImageUrl(mediaDetails?.filePath)
      } else {
        const filename = mediaDetails.thumbnail || generateAspectRatioImageURL(mediaDetails, aspectRatio)
        
        return filename
      }
    }
  }

  return (
    <Card key={index} sx={{ p: 3 }}>
      <CardHeader
        title={`${sectionTranslation?.addMedia?.cardTitle} - ${index + 1}`}
        action={
          <>
            <CropButton
              visibility={eachMediaDetails?.file instanceof Blob}
              handleCrop={(ratioObject) => {
                cropImageHandler(eachMediaDetails.file, eachMediaDetails?.id, ratioObject)
              }}
            />
            <IconButton aria-label='settings'>
              <CancelIcon
                onClick={() => {
                  handleMediaRemove(eachMediaDetails?.uuid ?? eachMediaDetails?.id ?? eachMediaDetails?._id)
                }}
              />
            </IconButton>
          </>
        }
      />
      <Stack gap={3}>
        <Grid container gap={1} justifyContent={'space-between'}>
          <Grid item xs={12} display={'flex'} justifyContent={'center'} alignItems={'center'}>
            <img
              width={'100%'}
              height={'150px'}
              alt='storyImage'
              style={{ objectFit: 'contain', userSelect: 'none', pointerEvents: 'none' }}
              src={getImageUrl(
                eachMediaDetails,
                mediaPageConfig?.multipleMediaSection?.multipleImages?.system?.aspectRatio
              )}
            />

            <Grid container rowSpacing={4}>
              {mediaPageConfig?.multipleMediaSection?.formFields?.heading?.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={`heading${index}`}
                      control={control}
                      rules={mediaPageConfig?.multipleMediaSection?.formFields?.heading?.rules}
                      render={({ field: { onChange } }) => (
                        <TextField
                          fullWidth
                          value={eachMediaDetails?.heading}
                          label={formFieldsTranslation?.image?.heading}
                          onChange={event => {
                            const value = event.target.value
                            onPickedImagesMediaChange('heading', value, index)
                            onChange(event)
                          }}
                          error={Boolean(errors[`heading${index}`])}
                        />
                      )}
                    />
                    {errors[`heading${index}`] && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors[`heading${index}`]?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {mediaPageConfig?.multipleMediaSection?.formFields?.imgSource?.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={`src${index}`}
                      control={control}
                      rules={mediaPageConfig?.multipleMediaSection?.formFields?.imgSource?.rules}
                      render={({ field: { onChange } }) => {
                        const rules = mediaPageConfig?.multipleMediaSection?.formFields?.imgSource?.rules
                        const imgSrcLength = eachMediaDetails?.source?.length

                        return (
                          <TextField
                            fullWidth
                            value={eachMediaDetails?.source}
                            label={formFieldsTranslation?.image?.source}
                            inputProps={{ maxLength: rules?.maxLength?.value }}
                            helperText={
                              imgSrcLength && imgSrcLength <= rules?.maxLength?.value
                                ? `${imgSrcLength}/${rules?.maxLength?.value}`
                                : ''
                            }
                            onChange={event => {
                              const sourceValue = event.target.value
                              onPickedImagesMediaChange('source', sourceValue, index)
                              onChange(event)
                            }}
                            error={Boolean(errors[`src${index}`])}
                          />
                        )
                      }}
                    />
                    {errors[`src${index}`] && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors[`src${index}`]?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}
              {mediaPageConfig?.multipleMediaSection?.formFields?.imgAlt?.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <Controller
                      name={`altText${index}`}
                      control={control}
                      rules={mediaPageConfig?.multipleMediaSection?.formFields?.imgAlt?.rules}
                      render={({ field: { onChange } }) => (
                        <TextField
                          fullWidth
                          value={eachMediaDetails?.alt}
                          label={formFieldsTranslation?.image?.alt}
                          onChange={event => {
                            const altTextValue = event.target.value
                            onPickedImagesMediaChange('alt', altTextValue, index)
                            onChange(event)
                          }}
                          error={Boolean(errors[`altText${index}`])}
                        />
                      )}
                    />
                    {errors[`altText${index}`] && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors[`altText${index}`]?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}

              {mediaPageConfig?.multipleMediaSection?.formFields?.imgTextAlignment?.visibility && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Text Alignment</InputLabel>
                    <Controller
                      name={`alignment${index}`}
                      control={control}
                      defaultValue="LOWER"
                      render={({ field: { value, onChange } }) => (
                        <Select
                          value={value}
                          label={'Text Alignment'}
                          onChange={(event) => {
                            const selectedValue = event.target.value;
                            onPickedImagesMediaChange('alignment', selectedValue, index);
                            onChange(event);
                          }}
                        >
                          <MenuItem value="UPPER">Upper</MenuItem>
                          <MenuItem value="MIDDLE">Middle</MenuItem>
                          <MenuItem value="LOWER">Lower</MenuItem>
                        </Select>
                      )}
                    />
                    {errors?.[`alignment${index}`] && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors?.[`alignment${index}`]?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}
            </Grid>
          </Grid>
        </Grid>
        <Grid container spacing={5}>
          {mediaPageConfig?.multipleMediaSection?.formFields?.imgCaption?.visibility && (
            <Grid item xs={12}>
              <Grid container spacing={5}>
                <Grid item xs={6} direction={'column'} display={'flex'} alignItems={'center'}>
                  <Typography variant='h6'>{formFieldsTranslation?.bodyCopy?.words}</Typography>
                  <Typography variant='h4' color={'red'} fontWeight={800}>
                    {getWordAndCharaterCount(filterDescription(watch(`caption${index}`)))?.word?.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6} direction={'column'} display={'flex'} alignItems={'center'}>
                  <Typography variant='h6'>{formFieldsTranslation?.bodyCopy?.characters}</Typography>
                  <Typography variant='h4' color={'red'} fontWeight={800}>
                    {getWordAndCharaterCount(filterDescription(watch(`caption${index}`)))?.char?.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={12} direction={'column'} display={'flex'} alignItems={'center'}>
                  <FormControl fullWidth>
                    <Controller
                      name={`caption${index}`}
                      control={control}
                      rules={mediaPageConfig?.multipleMediaSection?.formFields?.imgCaption?.rules}
                      render={({ field: { onChange } }) => {

                        // const rules = mediaPageConfig?.multipleMediaSection?.formFields?.imgCaption?.rules

                        return (
                          <RepublicEditor
                            placeholder={formFieldsTranslation?.image?.caption}
                            height={'200px'}
                            value={eachMediaDetails?.caption ?? ''}
                            onChange={data => {
                              onPickedImagesMediaChange('caption', data, index)
                              onChange(data)
                            }}
                            error={Boolean(errors[`caption${index}`])}
                          />
                        )
                      }}
                    />
                    {errors[`caption${index}`] && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors[`caption${index}`]?.message}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              </Grid>
            </Grid>
          )}
          {mediaPageConfig?.multipleMediaSection?.formFields?.imgRedirectUrl?.visibility && (
            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name={`redirectUrl${index}`}
                  control={control}
                  rules={mediaPageConfig?.multipleMediaSection?.formFields?.imgRedirectUrl?.rules}
                  render={({ field: { onChange } }) => (
                    <TextField
                      fullWidth
                      value={eachMediaDetails?.redirectUrl}
                      label={formFieldsTranslation?.image?.redirectUrl}
                      onChange={event => {
                        const redirectUrl = event.target.value
                        onPickedImagesMediaChange('redirectUrl', redirectUrl, index)
                        onChange(event)
                      }}
                      error={Boolean(errors[`redirectUrl${index}`])}
                    />
                  )}
                />
                {errors[`redirectUrl${index}`] && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors[`redirectUrl${index}`]?.message}</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
        </Grid>
      </Stack>
    </Card>
  )
}

export default MediaFormCard
