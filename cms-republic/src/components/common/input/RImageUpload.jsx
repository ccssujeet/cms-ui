import { Box, Button, CardContent, FormControl, FormHelperText, Grid, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Controller } from 'react-hook-form'
import styled from '@emotion/styled'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import { getFullImageUrl } from 'src/utils'

const ImgStyled = styled('img')(({ theme }) => ({
  width: 120,
  height: 120,
  marginRight: theme.spacing(5),
  borderRadius: '50%'
}))

const ResetButtonStyled = styled(Button)(({ theme }) => ({
  marginLeft: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    marginLeft: 0,
    textAlign: 'center',
    marginTop: theme.spacing(4)
  }
}))

const RImageUpload = ({ name, label, control, errors, rules, setValue }) => {

  const [pickedMedia, setPickedMedia] = useState(null)
  const [mediaModalType, setMediaModalType] = useState()

  useEffect(() => {
    setValue(name, pickedMedia?.image)
  }, [pickedMedia])

  const handleMediaModalClose = () => {
    setMediaModalType(false)
  }

  const handleImageUpload = event => {
    setMediaModalType(false)
  }

  const handleInputImageReset = () => {
    setValue(name, '')
    setPickedMedia(null)
  }

  return (
    <>
      <CardContent sx={{ pt: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ImgStyled
            src={pickedMedia?.image?.filePath ? getFullImageUrl(pickedMedia?.image?.filePath) : '/images/avatars/1.png'}
            alt='Profile Pic'
          />
          <div>
            <FormControl fullWidth>
              <Controller
                name={name}
                control={control}
                rules={rules}
                error={Boolean(errors[name])}
                render={() => (
                  <Grid display={'flex'} justifyContent={'start'}>
                    <Button
                      color='primary'
                      name={name}
                      variant='outlined'
                      onClick={() => {
                        setMediaModalType(MediaModalModeType.IMAGE)
                      }}
                      required
                    >
                      {label || 'Upload Profile Image'}
                    </Button>
                    <ResetButtonStyled
                      sx={{ height: '100%', borderRadius: '7px' }}
                      color='secondary'
                      variant='outlined'
                      onClick={handleInputImageReset}
                    >
                      Reset
                    </ResetButtonStyled>
                  </Grid>
                )}
              />
              {errors[name] && (
                <FormHelperText sx={{ color: 'error.main' }}>
                  {errors[name].message || 'This field is required'}
                </FormHelperText>
              )}
            </FormControl>

            <Typography sx={{ mt: 5, color: 'text.disabled' }}>Allowed PNG or JPEG. Max size of 500K.</Typography>
          </div>
        </Box>
      </CardContent>
      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleImageUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />
    </>
  )
}

export default RImageUpload
