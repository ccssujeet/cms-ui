import React from 'react'
import Box from '@mui/material/Box'

// ** static image
// import repLogo from '../../../../../public/assets/newHeader/repLogo.svg'
import republicTv from 'public/images/logo/republicLogo.svg'
import rbharat from 'public/images/logo/rbharat.svg'
import Image from 'next/image'
import { LANGUAGE } from 'src/utils/Constants'
import { useAuth } from 'src/hooks/useAuth'

const Logo = ({ navCollapsed }) => {
  const { domain: lang } = useAuth()?.user

  let logo = navCollapsed => {
    if (navCollapsed) {
      return <></>
    } else {
      return (
        <Image src={lang?.[0] === LANGUAGE.HINDI.value ? rbharat : republicTv} height={35} width={210} alt='logo' />
      )
    }
  }

  return <Box sx={{ display: 'flex', alignItems: 'center' }}>{logo(navCollapsed)}</Box>
}

export default Logo
