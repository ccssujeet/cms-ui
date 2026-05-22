import Icon from '../../../@core/components/icon'
import {
  Card,
  CardContent,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { MediaModalModeType } from './mediaModal'
import Button from '@mui/material/Button'
import { generateAspectRatioImageURL } from 'src/utils'

const BannerImage = props => {
  // ** Props
  const {
    eachFile,
    index,
    control,
    errors,
    mediaPageConfig,
    setMediaModalType,
    setReplacementImageRatio,
    cropImageHandler,
    ratioObject,
    translation: storyWritingTranslation,
    disableFields,
    imageCaptionValues,
    onInputChange

  } = props

  // ** Variables
  const sectionTranslation = storyWritingTranslation?.section
  const formFieldsTranslation = storyWritingTranslation?.formFields

  // ** Methods
  const getImageURL = imageFile => {
    if (imageFile?.croppedFile instanceof Blob || imageFile?.croppedFile instanceof File) {
      return URL.createObjectURL(imageFile?.croppedFile)
    }

    return generateAspectRatioImageURL(imageFile.filePath ?? imageFile.name)
  }

  return (
    <Grid item xs={12} sm={4} minWidth={'15%'}>
      <Card style={{ height: '100%' }}>
        <CardContent style={{ height: '100%' }}>
          <Grid style={{ height: '100%' }} container display={'flex'} justifyContent={'space-between'} spacing={5}>
            <Grid item xs={12}>
              <Grid
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <Typography
                  fontWeight={700}
                >{`${sectionTranslation?.bannerImage?.cardTitle} - ${ratioObject.display}`}</Typography>
                {
                  <Button
                    onClick={() => {
                      cropImageHandler(eachFile, undefined, ratioObject)
                    }}
                  >
                    <Icon icon={'lucide:crop'}></Icon>
                  </Button>
                }

                <IconButton
                  onClick={async () => {
                    setMediaModalType(MediaModalModeType.IMAGE)
                    setReplacementImageRatio({
                      ratio: ratioObject,
                      index: index
                    })
                  }}
                  color='primary'
                  component='label'
                >
                  <Icon icon={'line-md:upload-loop'}></Icon>
                </IconButton>
              </Grid>
              <img alt={'img'} style={{ width: '100%' }} src={getImageURL(eachFile)} />
            </Grid>
            <Grid
              item
              xs={12}
              style={{
                display: 'flex',
                alignContent: 'flex-end',
                justifyContent: 'flex-end',
                flexDirection: 'column'
              }}
            >
              <Grid container spacing={5}>
                {mediaPageConfig?.imageTitle?.visibility && (
                  <Grid item xs={12} sm={12}>
                    <FormControl fullWidth>
                      <Controller
                        name={`imgTitle${ratioObject?.key}`}
                        control={control}
                        rules={mediaPageConfig?.imageTitle?.rules}
                        render={({ field: { onChange } }) => (
                          <TextField
                            value={imageCaptionValues?.imgTitle || ''}
                            label={formFieldsTranslation?.image?.title}
                            multiline
                            rows={2}
                            onChange={(e) => {
                              onChange(e);
                              onInputChange(index, 'imgTitle', e.target.value, ratioObject?.key);
                            }}
                            error={Boolean(errors?.[`imgTitle${ratioObject?.key}`])}
                            disabled={disableFields}
                          />
                        )}
                      />
                      {errors?.[`imgTitle${ratioObject?.key}`] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors?.[`imgTitle${ratioObject?.key}`].message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}

                {mediaPageConfig?.imageSrc?.visibility && (
                  <Grid item xs={12} sm={12}>
                    <FormControl fullWidth>
                      <Controller
                        name={`imgSrc${ratioObject?.key}`}
                        control={control}
                        rules={mediaPageConfig?.imageSrc?.rules}
                        render={({ field: { onChange } }) => (
                          <TextField
                            value={imageCaptionValues?.imgSrc || ''}
                            label={formFieldsTranslation?.image?.source}
                            multiline
                            rows={3}
                            onChange={(e) => {
                              onChange(e);
                              onInputChange(index, 'imgSrc', e.target.value, ratioObject?.key);
                            }}
                            InputProps={{
                              sx: {
                                alignItems: 'baseline'
                              },
                              startAdornment: <InputAdornment position='start'>Image/</InputAdornment>
                            }}
                            disabled={disableFields}
                            error={Boolean(errors?.[`imgSrc${ratioObject?.key}`])}
                          />
                        )}
                      />
                      {errors?.[`imgSrc${ratioObject?.key}`] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors?.[`imgSrc${ratioObject?.key}`].message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}

                {mediaPageConfig?.imageCaption?.visibility && (
                  <Grid item xs={12} sm={12}>
                    <FormControl fullWidth>
                      <Controller
                        name={`imgCaption${ratioObject?.key}`}
                        control={control}
                        rules={mediaPageConfig?.imageCaption?.rules}
                        render={({ field: { onChange } }) => (
                          <TextField
                            value={imageCaptionValues?.imgCaption || ''}
                            label={formFieldsTranslation?.image?.caption}
                            onChange={(e) => {
                              onChange(e);
                              onInputChange(index, 'imgCaption', e.target.value, ratioObject?.key);
                            }}
                            multiline
                            rows={4}
                            error={Boolean(errors?.[`imgCaption${ratioObject?.key}`])}
                            disabled={disableFields}
                          />
                        )}
                      />
                      {errors?.[`imgCaption${ratioObject?.key}`] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors?.[`imgCaption${ratioObject?.key}`].message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}

                {mediaPageConfig?.imageAltText?.visibility && (
                  <Grid item xs={12} sm={12}>
                    <FormControl fullWidth>
                      <Controller
                        name={`imgAltText${ratioObject?.key}`}
                        control={control}
                        rules={mediaPageConfig?.imageAltText?.rules}
                        render={({ field: { onChange } }) => (
                          <TextField
                            value={imageCaptionValues?.imgAltText || ''}
                            label={formFieldsTranslation?.image?.alt}
                            onChange={(e) => {
                              onChange(e);
                              onInputChange(index, 'imgAltText', e.target.value, ratioObject?.key);
                            }}
                            error={Boolean(errors?.[`imgAltText${ratioObject?.key}`])}
                            disabled={disableFields}
                          />
                        )}
                      />
                      {errors?.[`imgAltText${ratioObject?.key}`] && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          {errors?.[`imgAltText${ratioObject?.key}`]?.message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Grid>
  )
}

export default BannerImage
