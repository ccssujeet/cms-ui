// ** React Imports
import { useState, Fragment } from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** MUI Imports
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import Badge from '@mui/material/Badge'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Context
import { useAuth } from 'src/hooks/useAuth'
import { generateAspectRatioImageURL, getLanguageFullName } from 'src/utils'
import RepublicSpinner from 'src/components/common/spinner'
import { postApiCall } from 'src/services/http/HttpClient'
import { CHANGE_PASSWORD } from 'src/services/http/EndPoints'
import { IMAGE_ASPECT_RATIO, USER_ROLE } from 'src/utils/Constants'
import { useConfirm } from 'material-ui-confirm'
import toast from 'react-hot-toast'
import { Chip, FormControl, FormHelperText, Grid, InputAdornment, TextField } from '@mui/material'
import { RepublicDialog } from 'src/components/common/republicDialog'

import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { useDomain } from 'src/context/DomainContext'
import { permissionsList } from 'src/helper/constant'

// ** Styled Components
const BadgeContentSpan = styled('span')(({ theme }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: theme.palette.success.main,
  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`
}))

const passwordInitialState = {
  current: { value: '', message: '', showPassword: false },
  new: { value: '', message: '', showPassword: false },
  confirmNew: { value: '', message: '', showPassword: false }
}

const UserDropdown = props => {
  // ** Props
  const { settings, notificationData } = props

  // ** States
  const [anchorEl, setAnchorEl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [changePasswordVisbility, setChangePasswordVisbility] = useState()

  const [passwords, setPasswords] = useState(passwordInitialState)

  // ** Hooks
  const router = useRouter()
  const { user, logout, role } = useAuth()
  const domains = useDomain()
  const confirm = useConfirm()

  // ** Vars
  const { direction } = settings

  const handleDropdownOpen = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownClose = url => {
    if (url) {
      router.push(url)
    }
    setAnchorEl(null)
  }

  const styles = {
    py: 2,
    px: 4,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    color: 'text.primary',
    textDecoration: 'none',
    '& svg': {
      mr: 2,
      fontSize: '1.375rem',
      color: 'text.primary'
    }
  }

  const handleLogout = () => {
    logout()
    handleDropdownClose()
  }

  const performPasswordChange = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        toast.success(`Your password has been successfully updated.`, {
          position: 'top-center'
        })
        setPasswords(passwordInitialState)
        setChangePasswordVisbility(false)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
        setChangePasswordVisbility(false)
      },
      onResponseError() {
        setLoading(false)
        setChangePasswordVisbility(false)
      }
    }
    postApiCall(
      CHANGE_PASSWORD,
      {
        password: passwords.current.value,
        new_password: passwords.new.value,
        confirm_password: passwords.confirmNew.value
      },
      responseHandler
    )
  }

  const confirmResetPassword = () => {
    setChangePasswordVisbility(true);
    handleDropdownClose();
  }

  const confirmLogout = () => {
    confirm({
      confirmationText: 'Yes',
      cancellationText: 'No',
      description: <Typography variant='subtitle1'>{`Do you want to logout?`}</Typography>
    })
      .then(() => {
        handleLogout()
      })
      .catch(() => { })
      handleDropdownClose();
  }

  const handlePasswordOnChange = (value, key, keyTocompare = '') => {
    setPasswords(prevValue => ({ ...prevValue, [key]: { value: value } }))

    if (value && passwords.confirmNew.value && keyTocompare) {
      setPasswords(prevValue => ({
        ...prevValue,
        confirmNew: {
          ...prevValue.confirmNew,
          message: value === passwords?.[keyTocompare].value ? 'Password Matched' : 'Password Mismatched',
          color: value === passwords?.[keyTocompare].value ? 'green' : 'red',
          status: passwords.current.value !== '' && value === passwords?.[keyTocompare].value
        }
      }))
    } else if (passwords?.new?.value !== '' && passwords?.confirmNew?.value !== '') {
      setPasswords(prevValue => ({
        ...prevValue,
        confirmNew: {
          ...prevValue.confirmNew,
          status: value !== '' && passwords?.new?.value === passwords?.confirmNew?.value
        }
      }))
    }
  }

  const handleClickShowPassword = key =>
    setPasswords(prevValue => ({
      ...prevValue,
      [key]: { ...prevValue[key], showPassword: !prevValue[key].showPassword }
    }))

  const handleChange = e => {
    e.preventDefault()
  }

  const getCurrentDomain = shortCode => {
    let currentDomain = domains.filter((domain) => {
      if (domain?.lang == shortCode) {

        return 1
      }
    })

    return currentDomain[0]
  }

  const hasPermission = (permissionName) => {
    return user?.permissions.some((permission) => permission.resource === permissionName);
  }

  return (
    <Fragment>
      <Badge
        overlap='circular'
        onClick={handleDropdownOpen}
        sx={{ ml: 2, cursor: 'pointer' }}
        badgeContent={<BadgeContentSpan />}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
      >
        <Avatar
          alt={user?.image?.alt ?? 'profile'}
          onClick={handleDropdownOpen}
          sx={{ width: 40, height: 40 }}
          src={generateAspectRatioImageURL(user?.image, IMAGE_ASPECT_RATIO['1_1'].key)}
        />
      </Badge>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => handleDropdownClose()}
        sx={{ '& .MuiMenu-paper': { width: 230, mt: 4 } }}
        anchorOrigin={{ vertical: 'bottom', horizontal: direction === 'ltr' ? 'right' : 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: direction === 'ltr' ? 'right' : 'left' }}
      >
        <Box sx={{ pt: 2, pb: 3, px: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Badge
              overlap='circular'
              badgeContent={<BadgeContentSpan />}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right'
              }}
            >
              <Avatar
                alt={user?.image?.alt ?? 'profile'}
                src={generateAspectRatioImageURL(user?.image, IMAGE_ASPECT_RATIO['1_1'].key)}
                sx={{ width: '2.5rem', height: '2.5rem' }}
              />
            </Badge>
            <Box sx={{ display: 'flex', ml: 3, alignItems: 'flex-start', flexDirection: 'column' }}>
              <Typography variant='capitalize' sx={{ fontWeight: 600 }}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant='body2 capitalize' sx={{ fontSize: '0.8rem', color: 'text.disabled' }}>
                {user?.accountType}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Divider sx={{ mt: '0 !important' }} />
        <MenuItem sx={{ p: 0 }} onClick={() => handleDropdownClose()}>
          <Box sx={styles}>Language: {getCurrentDomain(user.domain?.[0])?.name}</Box>
        </MenuItem>


        <Divider />
        {USER_ROLE[user?.role]?.moduleConfig?.resetPassword?.allowSelfReset && (
          <MenuItem
            onClick={confirmResetPassword}
            sx={{ py: 2, '& svg': { mr: 2, fontSize: '1.375rem', color: 'text.primary' } }}
          >
            <Icon icon='material-symbols:key-outline' />
            Change Password 
          </MenuItem>
        )}

        {hasPermission(permissionsList.USER_PROFILE_REQUEST.key) && (
          <MenuItem sx={{ p: 0 }} onClick={() => {router.push('/profile-request');handleDropdownClose()}}>
            <Box sx={styles}>Profile Request  <Chip sx={{ mx: 2 }}  color='warning' label={notificationData?.pendingProfileCount} /></Box>
          </MenuItem>
        )}


        <MenuItem sx={{ p: 0 }} onClick={() => {router.push('/profile');handleDropdownClose()}}>
          <Box sx={styles}>Update Profile</Box>
        </MenuItem>



        <MenuItem
          onClick={confirmLogout}
          sx={{ py: 2, '& svg': { mr: 2, fontSize: '1.375rem', color: 'text.primary' } }}
        >
          <Icon icon='mdi:logout-variant' />
          Logout
        </MenuItem>
      </Menu>

      <RepublicSpinner open={loading} />

      <RepublicDialog
        title={'Change Password'}
        open={changePasswordVisbility}
        positiveLabel='Change'
        handlePositive={() => {
          performPasswordChange()
        }}
        positiveProperties={{ disabled: loading || !passwords.confirmNew.status }}
        handleNegative={() => {
          setChangePasswordVisbility(false)
        }}
        handleClose={() => {
          setChangePasswordVisbility(false)
        }}
        description={
          <Grid container spacing={5} pt={1}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <TextField
                  value={passwords?.current?.value}
                  type={passwords.current.showPassword ? 'text' : 'password'}
                  onCut={handleChange}
                  onCopy={handleChange}
                  label={'Current Password'}
                  onChange={event => {
                    handlePasswordOnChange(event.target.value, 'current')
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          handleClickShowPassword('current')
                        }}
                        position='start'
                      >
                        {passwords.current.showPassword ? <VisibilityOff /> : <Visibility />}
                      </InputAdornment>
                    )
                  }}
                />
              </FormControl>
              <FormHelperText>{passwords?.current?.message}</FormHelperText>
            </Grid>
            <Grid item xs={12}>
              <Divider>New Password</Divider>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <TextField
                  value={passwords?.new?.value}
                  type={passwords.new.showPassword ? 'text' : 'password'}
                  onCut={handleChange}
                  onCopy={handleChange}
                  onPaste={handleChange}
                  label={'New Password'}
                  onChange={event => {
                    handlePasswordOnChange(event.target.value, 'new', 'confirmNew')
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          handleClickShowPassword('new')
                        }}
                        position='start'
                      >
                        {passwords.new.showPassword ? <VisibilityOff /> : <Visibility />}
                      </InputAdornment>
                    )
                  }}
                />
              </FormControl>
              <FormHelperText>{passwords?.new?.message}</FormHelperText>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <TextField
                  value={passwords?.confirmNew?.value}
                  type={passwords.confirmNew.showPassword ? 'text' : 'password'}
                  onCut={handleChange}
                  onCopy={handleChange}
                  onPaste={handleChange}
                  label={'Confirm New Password'}
                  onChange={event => {
                    handlePasswordOnChange(event.target.value, 'confirmNew', 'new')
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          handleClickShowPassword('confirmNew')
                        }}
                        position='start'
                      >
                        {passwords.confirmNew.showPassword ? <VisibilityOff /> : <Visibility />}
                      </InputAdornment>
                    )
                  }}
                />
              </FormControl>
              <FormHelperText sx={{ color: passwords?.confirmNew?.color }}>
                {passwords?.confirmNew?.message}
              </FormHelperText>
            </Grid>
          </Grid>
        }
      />
    </Fragment>
  )
}

export default UserDropdown
