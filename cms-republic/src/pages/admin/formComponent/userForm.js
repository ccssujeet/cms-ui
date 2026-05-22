// ** MUI Imports
import { FormControlLabel, Switch, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CardContent from '@mui/material/CardContent'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'
import Grid from '@mui/material/Grid'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { styled } from '@mui/material/styles'
import TextField from '@mui/material/TextField'

// ** Third Party Imports
import { Controller } from 'react-hook-form'

// api import
import { useState } from 'react'
import DatePicker from 'react-datepicker'
import { toast } from 'react-hot-toast'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { upload } from 'src/services/api/media'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { ACCOUNT_TYPE, USER_ROLE } from 'src/utils/Constants'
import { MediaModal, MediaModalModeType } from '../../../components/writingStory/media/mediaModal'
import { CustomInput, getFullImageUrl, IMAGE_SIZE_LIMIT, isNonEmptyObject, SIZE_TYPE } from '../../../utils'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'

// List of roles that have superadmin privileges
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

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

const UserForm = props => {
  // ** States
  const [isLoading, setIsLoading] = useState(false)
  const [activeImage, setActiveImage] = useState(null)

  // ** Hooks
  const { user: authUser } = useAuth()

  const isCurrentUserSuperAdmin = SUPER_ADMIN_ROLES.includes(authUser?.accessType)

  const {
    user,
    setUser,

    handleSubmit,
    onSubmit,
    watch,
    control,
    errors,
    clearErrors,
    setValue,
    setImgSrc,

    setMediaModalType,
    mediaModalType,
    setPickedMedia,
    pickedMedia
  } = props

  const upsert = useTranslation(MODULE.userManagement)?.upsert

  const handleMediaModalClose = () => {
    setMediaModalType(false)
  }

  const handleImageUpload = (mode, selectedMedia) => {
    setMediaModalType(false)
    if (isNonEmptyObject(selectedMedia?.image)) {
      setValue(activeImage, selectedMedia?.image)
      clearErrors(activeImage)
    }

    // setActiveImage(selectedMedia)
  }

  // TODO Please refrain from deleting this method, as we may transition from ImageBank to system imagefile upload at any time.
  const handleInputImageChange = file => {
    const { files } = file.target
    const IMAGESIZE = IMAGE_SIZE_LIMIT(1, SIZE_TYPE.MB)
    if (files[0]?.size > IMAGESIZE?.value) {
      toast.error(`Please upload profile image less than ${IMAGESIZE?.display}. `)

      return
    }

    uploadUserImage(files[0])
  }

  const uploadUserImage = async file => {
    setIsLoading(true)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('caption', 'admin-profile')
    formData.append('name', 'admin-profile')
    formData.append('directory', 'user')
    formData.append('hidden', 1)

    let image = await upload(formData)

    if (image && image?.data?.filePath) {
      setValue('profileImage', image?.data)
      setUser({ ...user, profilePicture: getFullImageUrl(image?.data?.filePath) })
      setImgSrc(getFullImageUrl(image?.data?.filePath))
    } else {
      !image?.data.filePath && toast.error('Please upload profile image.')
    }

    setIsLoading(false)
  }

  const resetProfileImage = () => {
    setImgSrc(null)
    setValue('image', null)
  }

  const resetBannerImage = () => {
    setValue('bannerImage', null)
  }

  const submitHandler = formdata => {
    onSubmit(formdata)
  }
  

  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={12}>
          <CardContent sx={{ pt: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <ImgStyled
                src={
                  watch("image")?.filePath ? getFullImageUrl(watch("image")?.filePath) : '/images/avatars/1.png'
                }
                alt='Profile_Image'
              />
              <div>
                <FormControl fullWidth>
                  <Controller
                    name='image'
                    control={control}
                    rules={{ required: 'Please upload profile image' }}
                    render={() => (
                      <Grid display={'flex'} justifyContent={'start'}>
                        <Button
                          color='primary'
                          name='image'
                          variant='outlined'
                          onClick={() => {
                            setActiveImage('image')
                            setMediaModalType(MediaModalModeType.IMAGE)
                          }}
                          required
                        >
                          {upsert?.userProfile?.action?.upload}
                        </Button>
                        <ResetButtonStyled
                          sx={{ height: '100%', borderRadius: '7px' }}
                          color='secondary'
                          variant='outlined'
                          onClick={() => resetProfileImage()}
                        >
                          {upsert?.userProfile?.action?.reset}
                        </ResetButtonStyled>
                      </Grid>
                    )}
                  />

                  {errors.image && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.image?.message}</FormHelperText>
                  )}
                </FormControl>

                <Typography sx={{ mt: 5, color: 'text.disabled' }}>{upsert?.userProfile?.note}</Typography>
              </div>
            </Box>
          </CardContent>
        </Grid>



        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <Controller
              name='firstName'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <TextField
                  value={value}
                  label={upsert?.firstName}
                  onChange={onChange}
                  error={Boolean(errors.firstName)}
                />
              )}
            />
            {errors.firstName && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.firstName.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <Controller
              name='lastName'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <TextField
                  value={value}
                  label={upsert?.lastName}
                  onChange={onChange}
                  error={Boolean(errors.lastName)}
                />
              )}
            />
            {errors.lastName && <FormHelperText sx={{ color: 'error.main' }}>{errors.lastName.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <Controller
              name='email'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <TextField value={value} label={upsert?.email} onChange={onChange} error={Boolean(errors.email)} />
              )}
            />
            {errors.email && <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel required error={Boolean(errors.accessType)}>
              {upsert?.role}
            </InputLabel>
            <Controller
              name='accessType'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                < Select
                  value={value}
                  label={upsert?.role}
                  onChange={event => {
                    const role = event.target.value
                    const defaultType = USER_ROLE?.[role]?.accountTypes[0]?.value

                    onChange(role)
                    setValue('type', defaultType)
                    clearErrors(['type'])

                    // Reset permissions to default for the new role when role changes
                    const defaultAccess = USER_ROLE?.[role]?.defaultAccess || []

                    const defaultPermissions = defaultAccess.map(module => ({
                      resource: module?.key,
                      actions: ['read']
                    }))

                    // Use functional update to ensure we have the latest state
                    setUser(prevUser => ({ ...prevUser, accessType: role, permissions: defaultPermissions }))
                  }}
                  error={Boolean(errors.accessType)}
                >
                  {Object.values(USER_ROLE)
                    ?.filter(eachRole => {
                      // If current user is not SUPER admin, filter out SUPER role from dropdown
                      if (!isCurrentUserSuperAdmin && eachRole?.key === 'SUPER') {
                        return false
                      }

                      // If current user is ADMIN, restrict them to ADMIN, WRITER, EDITOR
                      if (authUser?.accessType === 'ADMIN') {
                        const allowedForAdmin = ['ADMIN', 'WRITER', 'EDITOR']
                        if (!allowedForAdmin.includes(eachRole?.key)) {
                          return false
                        }
                      }

                      return true
                    })
                    ?.map(eachRole => (
                      <MenuItem key={eachRole?.key} value={eachRole?.key}>
                        {eachRole?.display}
                      </MenuItem>
                    ))}
                </Select>
              )}
            />
            {errors.accessType && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.accessType.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <Controller
              name='position'
              control={control}
              rules={{ required: false }}
              render={({ field: { value, onChange } }) => (
                <TextField value={value} label={upsert?.position} onChange={onChange} error={Boolean(errors.position)} />
              )}
            />
            {errors.position && <FormHelperText sx={{ color: 'error.main' }}>{errors.position.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel id='status' error={Boolean(errors.status)} htmlFor=''>
              {upsert?.status}
            </InputLabel>
            <Controller
              name='status'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <Select value={value} label={upsert?.status} onChange={onChange} error={Boolean(errors.status)}>
                  <MenuItem value='ACTIVE'>Active</MenuItem>
                  <MenuItem value='INACTIVE'>Inactive</MenuItem>
                </Select>
              )}
            />
            {errors.status && <FormHelperText sx={{ color: 'error.main' }}>{errors.status.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='designation'
              control={control}
              rules={{ required: 'This field is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.designation}
                  inputProps={{ maxLength: 30 }}
                  error={Boolean(errors.designation)}
                />
              )}
            />
            {errors.designation && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.designation.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth required error={Boolean(errors.type)}>
            <InputLabel>{upsert?.accountType}</InputLabel>
            <Controller
              name='type'
              control={control}
              rules={{ required: 'Please select account type' }}
              render={({ field: { value, onChange } }) => (
                <Select disabled={!watch('accessType')} label={upsert?.accountType} value={value} onChange={onChange}>
                  {USER_ROLE?.[watch('accessType')]?.accountTypes?.map((eachType, index) => {
                    return (
                      <MenuItem key={index} value={eachType.value}>
                        {eachType.display}
                      </MenuItem>
                    )
                  })}
                </Select>
              )}
            />
            {errors.type && (
              <FormHelperText sx={{ color: 'error.main' }} id='validation-basic-radio'>
                This field is required
              </FormHelperText>
            )}
          </FormControl>
        </Grid>


        <Grid item xs={12}>
          <FormControl fullWidth>
            <Controller
              name='description'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  rows={2}
                  multiline
                  {...field}
                  label={upsert?.bio}
                  error={Boolean(errors.description)}
                  aria-describedby='validation-basic-textarea'
                />
              )}
            />
            {errors.description && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        {watch("type") == ACCOUNT_TYPE.anchor.value && (
          <>
            <Grid item xs={12} sm={3}>
              <Button
                fullWidth
                sx={{ borderRadius: '7px' }}
                component='label'
                color='primary'
                variant='outlined'
                onClick={() => {
                  setActiveImage('bannerImage')
                  setMediaModalType(MediaModalModeType.IMAGE)
                }}
              >
                Upload Banner Image
              </Button>
              <Button
                fullWidth
                sx={{ marginTop: '5px', borderRadius: '7px' }}
                color='secondary'
                variant='outlined'
                onClick={() => resetBannerImage()}
              >
                {upsert?.userProfile?.action?.reset}
              </Button>
            </Grid>
            <Grid item xs={8}>
              <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                <Controller
                  name={"bannerImage"}
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value } }) => (
                    <img
                      src={watch("bannerImage")?.filePath ? getFullImageUrl(watch("bannerImage")?.filePath) : '/images/avatars/1.png'}
                      alt='Banner_image'
                      style={{ width: '100%', maxHeight: '300px', }}
                    />
                  )}
                />
                {errors['bannerImage'] && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors["bannerImage"].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          </>
        )}

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth required error={Boolean(errors.gender)}>
            <InputLabel>{upsert?.gender}</InputLabel>
            <Controller
              name='gender'
              control={control}
              defaultValue={'Male'}
              rules={{ required: 'Please select gender' }}
              render={({ field: { value, onChange } }) => (
                <Select label={upsert?.gender} defaultValue={'Male'} value={value} onChange={onChange}>
                  {['Male', 'Female', 'Other'].map((eachGender, index) => {
                    return (
                      <MenuItem key={index} value={eachGender}>
                        {eachGender}
                      </MenuItem>
                    )
                  })}
                </Select>
              )}
            />
            {errors.gender && (
              <FormHelperText sx={{ color: 'error.main' }} id='validation-basic-radio'>
                {errors.gender.message}
              </FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name="dob"
              control={control}
              rules={{
                required: 'Date of Birth is required',
                validate: {
                  pastDate: value =>
                    value && new Date(value) < new Date() || 'Date of Birth cannot be in the future',
                  minimumAge: value =>
                    value &&
                    new Date().getFullYear() - new Date(value).getFullYear() >= 18 ||
                    'You must be at least 18 years old',
                },
              }}
              render={({ field: { value, onChange } }) => (
                <DatePickerWrapper>
                  <DatePicker
                    selected={value ? new Date(value) : null}
                    onChange={datetime => {
                      onChange(datetime);
                    }}
                    error={Boolean(errors?.dob)}
                    customInput={
                      <CustomInput
                        label="Date of Birth *"
                        error={Boolean(errors.dob)}
                      />
                    }
                  />
                </DatePickerWrapper>
              )}
            />
            {errors?.dob && (
              <FormHelperText sx={{ color: 'error.main' }}>
                {errors.dob.message}
              </FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='facebook'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.facebook}
                  error={Boolean(errors.facebook)}
                />
              )}
            />
            {errors.facebook && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.facebook.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='twitter'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.twitter}
                  error={Boolean(errors.twitter)}
                />
              )}
            />
            {errors.twitter && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.twitter.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='linkedin'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.linkedin}
                  error={Boolean(errors.linkedin)}
                />
              )}
            />
            {errors.linkedin && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.linkedin.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='instagram'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.instagram}
                  error={Boolean(errors.instagram)}
                />
              )}
            />
            {errors.instagram && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.instagram.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='threads'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.threads}
                  error={Boolean(errors.threads)}
                />
              )}
            />
            {errors.threads && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.threads.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='pinterest'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.pinterest}
                  error={Boolean(errors.pinterest)}
                />
              )}
            />
            {errors.pinterest && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.pinterest.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='youtube'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.youtube}
                  error={Boolean(errors.youtube)}
                />
              )}
            />
            {errors.youtube && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.youtube.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name='wikipedia'
              control={control}
              rules={{ required: false }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={upsert?.wikipedia}
                  error={Boolean(errors.wikipedia)}
                />
              )}
            />
            {errors.wikipedia && (
              <FormHelperText sx={{ color: 'error.main' }}>{errors.wikipedia.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name="showOnWebsite"
              control={control}
              defaultValue={true}
              rules={{ required: false }}
              render={({ field: { value, onChange, ...restField } }) => (
                <FormControlLabel
                  control={
                    <Switch
                      checked={Boolean(value)}
                      onChange={(e) => onChange(e.target.checked)}
                      {...restField}
                    />
                  }
                  label="Show this account on author listing page"
                />
              )}
            />
            {errors.showOnWebsite && (
              <FormHelperText sx={{ color: 'error.main' }}>
                {errors.showOnWebsite.message}
              </FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button size='large' variant='outlined' color='secondary' disabled>
            {upsert?.action?.back}
          </Button>
          <Button size='large' type='submit' variant='contained'>
            {upsert?.action?.next}
          </Button>
        </Grid>
      </Grid>
      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleImageUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />
    </form>
  )
}

export default UserForm
