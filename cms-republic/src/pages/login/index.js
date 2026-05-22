// ** React Imports
import { useState, useEffect } from 'react'

import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import TextField from '@mui/material/TextField'
import InputLabel from '@mui/material/InputLabel'
import IconButton from '@mui/material/IconButton'
import FormControl from '@mui/material/FormControl'
import OutlinedInput from '@mui/material/OutlinedInput'
import { styled } from '@mui/material/styles'
import FormHelperText from '@mui/material/FormHelperText'
import InputAdornment from '@mui/material/InputAdornment'
import Typography from '@mui/material/Typography'
import MuiFormControlLabel from '@mui/material/FormControlLabel'
// ** Hooks
import { loadRuntimeConfig } from 'src/services/config/apiConfig'
// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Third Party Imports
import * as yup from 'yup'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'

// ** Layout Import
import BlankLayout from 'src/@core/layouts/BlankLayout'

import republicTv from 'public/images/logo/republicLogo.svg'
import Image from 'next/image'
import { Grid, MenuItem, Select, Stack, Card, CircularProgress } from '@mui/material'
import { useDomain } from 'src/context/DomainContext'
import { capitalize } from 'src/components/writingStory/utils'

// ** Styled Components

const TypographyStyled = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  letterSpacing: '0.18px',
  marginBottom: theme.spacing(1.5),
  [theme.breakpoints.down('md')]: { marginTop: theme.spacing(8) }
}))

const FormControlLabel = styled(MuiFormControlLabel)(({ theme }) => ({
  '& .MuiFormControlLabel-label': {
    fontSize: '0.875rem',
    color: theme.palette.text.secondary
  }
}))

const schema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().min(5).required()
})

const defaultValues = {
  password: '',
  email: '',
  lang: 'E',
}

const LoginPage = () => {

  // Runtime ENV Load
  useEffect(() => {
    loadRuntimeConfig()
  }, [])

  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  // ** Hooks
  const auth = useAuth()
  const domains = useDomain()


  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onBlur',
    resolver: yupResolver(schema)
  })

  const onSubmit = data => {
    const { email, password, lang } = data
    const filteredEmail = email?.toLowerCase()?.trim()

    setLoading(true)

    auth.login({ lang, email: filteredEmail, password, rememberMe }, () => {
      setError('email', {
        type: 'manual',
        message: 'Email or Password is invalid'
      })
      setLoading(false)
    })
  }

  return (
    <Stack
      alignItems={'center'}
      justifyContent={'center'}
      height={'100vh'}
      gap={5}
      sx={{
        backgroundColor: 'background.paper'
      }}
    >
      <Stack
        gap={5}
        style={{
          overflow: 'auto',
          width: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Grid container>
          <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
            <Image src={republicTv} height={35} width={210} alt='logo' />
          </Grid>
          <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
            <TypographyStyled variant='h5'>Welcome to Republic Digital</TypographyStyled>
          </Grid>
          <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
            <Typography variant='body2'>Please sign-in to your account.</Typography>
          </Grid>
        </Grid>

        <Stack paddingX={'35%'}>
          <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
            <Grid container gap={5}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <Controller
                    name='email'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <TextField
                        autoFocus
                        type='email'
                        label='Email'
                        value={value}
                        onChange={onChange}
                        error={Boolean(errors.email)}
                      />
                    )}
                  />
                  {errors.email && <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel error={Boolean(errors.password)}>Password</InputLabel>
                  <Controller
                    name='password'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <OutlinedInput
                        value={value}
                        label='Password'
                        onChange={onChange}
                        error={Boolean(errors.password)}
                        type={showPassword ? 'text' : 'password'}
                        endAdornment={
                          <InputAdornment position='end'>
                            <IconButton
                              edge='end'
                              onMouseDown={e => e.preventDefault()}
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              <Icon icon={showPassword ? 'mdi:eye-outline' : 'mdi:eye-off-outline'} fontSize={20} />
                            </IconButton>
                          </InputAdornment>
                        }
                      />
                    )}
                  />
                  {errors.password && (
                    <FormHelperText sx={{ color: 'error.main' }} id=''>
                      {errors.password.message}
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel error={Boolean(errors.lang)}>Select Language</InputLabel>
                  <Controller
                    name='lang'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <Select
                        value={value}
                        label='Select Language'
                        error={Boolean(errors.storyType)}
                        onChange={onChange}
                      >
                        {domains?.map(domain => (
                          <MenuItem key={domain?.lang} value={domain?.lang}>
                            {capitalize(domain?.name)}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors?.lang && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors?.lang?.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  label='Remember Me'
                  control={<Checkbox checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} />}
                />
              </Grid>

              <Grid item xs={12}>
              <Button
                  fullWidth
                  size='large'
                  type='submit'
                  variant='contained'
                  sx={{ mb: 7 }}
                  disabled={loading}
                >
                  {loading ? (
                    <CircularProgress size={24} color='inherit' />
                  ) : (
                    'Login'
                  )}
                </Button>
              </Grid>
            </Grid>
          </form>
        </Stack>
      </Stack>
    </Stack>
  )
}

LoginPage.getLayout = page => <BlankLayout>{page}</BlankLayout>

LoginPage.guestGuard = true

export default LoginPage
