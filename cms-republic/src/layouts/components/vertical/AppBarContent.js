// ** MUI Imports
import { Divider, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { useEffect, useState } from 'react'
import { useConfirm } from 'material-ui-confirm'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Components
import ModeToggler from 'src/@core/layouts/components/shared-components/ModeToggler'
import UserDropdown from 'src/@core/layouts/components/shared-components/UserDropdown'
import { GET_HELP_CENTER_QnAs, USERS_NOTIFICATION } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import RealTimeClock from 'src/components/common/RealTimeClock'
import { capitalize } from 'src/components/writingStory/utils'
import { useDomain } from 'src/context/DomainContext'
import { useAuth } from 'src/hooks/useAuth'
import NewFeaturesBadge from 'src/components/common/newFeatureBadge/NewFeaturesBadge'

const AppBarContent = props => {
  // ** Props
  const { hidden, settings, saveSettings, toggleNavVisibility } = props
  const { user, logout } = useAuth()
  const domains = useDomain()
  const confirm = useConfirm()

  const fullName = `${user?.firstName || ''} ${user?.lastName || ''}`


  const confirmLogout = () => {
    confirm({
      confirmationText: 'Yes',
      cancellationText: 'No',
      description: <Typography variant='subtitle1'>{`Do you want to logout?`}</Typography>
    })
      .then(() => {
        logout()
      })
      .catch(() => { })
  }

  const [notificationData, setNotificationData] = useState([])
  const [helpCenterData , setHelpCenterData] = useState([])

  // ** Functions
  const getNotificationDetail = async () => {
    const responseHandler = {
      onResponseSuccess(response) {
  
        setNotificationData(response.data)
      },
      onResponseFailed() {

      },
      onResponseError() {

      }
    }

    getApiCall(USERS_NOTIFICATION, responseHandler)
  }

  const getHelpCenterDetail = async () => {
    const responseHandler = {
      onResponseSuccess(response) {
        const activeQnAs = response?.data?.filter(eachQnA => eachQnA?.isActive === true)
        setHelpCenterData(activeQnAs)
      },
      onResponseFailed() {

      },
      onResponseError() {

      }
    }
    
    // getApiCall(GET_HELP_CENTER_QnAs(), responseHandler)
  }

  useEffect(() => {
    async function fetchData() {
      await getNotificationDetail()
      await getHelpCenterDetail()
    }
    fetchData()
  }, [])

  return (
    <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Box className='actions-left' sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
        {hidden ? (
          <IconButton color='inherit' sx={{ ml: -2.75 }} onClick={toggleNavVisibility}>
            <Icon icon='mdi:menu' />
          </IconButton>
        ) : null}

        <ModeToggler settings={settings} saveSettings={saveSettings} />
      </Box>

      <Box className='actions-right' sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>

        <Typography style={{ fontWeight: 600, color: "black" }}>👤 {capitalize(fullName)}</Typography>
        <Divider orientation='vertical' style={{ backgroundColor: 'black', height: '20px' }} />

        <Typography style={{ fontWeight: 600, color: "black" }}>🛂 {capitalize(user?.role)}</Typography>
        <Divider orientation='vertical' style={{ backgroundColor: 'black', height: '20px' }} />

        <Typography style={{ fontWeight: 600, color: "black" }}><RealTimeClock /></Typography>

        <Divider orientation='vertical' style={{ backgroundColor: 'black', height: '20px' }} />
        <Typography style={{ fontWeight: 600, color: "black" }}>🌐 {capitalize(domains?.find(eachDomain => eachDomain?.lang === user?.domain?.[0])?.name)}</Typography>

        <Divider orientation='vertical' style={{ backgroundColor: 'black', height: '20px' }} />
        <Typography
          style={{ fontWeight: 600, color: "black", cursor: 'pointer' }}
          onClick={confirmLogout}
        >
          ↪ Logout
        </Typography>
        {/* <NewFeaturesBadge features={helpCenterData} />  */}
      </Box>
      <Box className='actions-right' sx={{ display: 'flex', alignItems: 'center' }}>
        <UserDropdown settings={settings} notificationData={notificationData} />
      </Box>
    </Box>
  )
}

export default AppBarContent

