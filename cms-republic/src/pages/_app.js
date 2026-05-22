import Head from 'next/head'
import { Router } from 'next/router'
import { loadRuntimeConfig, getRuntimeEnv } from 'src/utils/runtimeEnv'

import { Provider } from 'react-redux'
import { store } from 'src/store'

import NProgress from 'nprogress'

import { CacheProvider } from '@emotion/react'

import { defaultACLObj } from 'src/configs/acl'
import themeConfig from 'src/configs/themeConfig'

import { Toaster } from 'react-hot-toast'

import AclGuard from 'src/@core/components/auth/AclGuard'
import AuthGuard from 'src/@core/components/auth/AuthGuard'
import GuestGuard from 'src/@core/components/auth/GuestGuard'
import ThemeComponent from 'src/@core/theme/ThemeComponent'
import UserLayout from 'src/layouts/UserLayout'

import Spinner from 'src/@core/components/spinner'

import { SettingsConsumer, SettingsProvider } from 'src/@core/context/settingsContext'
import { AuthProvider } from 'src/context/AuthContext'

import ReactHotToast from 'src/@core/styles/libs/react-hot-toast'

import { createEmotionCache } from 'src/@core/utils/create-emotion-cache'

import 'react-perfect-scrollbar/dist/css/styles.css'
import 'src/iconify-bundle/icons-bundle-react'

import { ConfirmProvider } from 'material-ui-confirm'
import Script from 'next/script'
import { useEffect } from 'react'

import { DomainProvider } from 'src/context/DomainContext'

import '../../styles/globals.css'

import useSocket from 'src/hooks/useSocket'
import { updateConnection } from 'src/store/apps/socket/slice'

const clientSideEmotionCache = createEmotionCache()

// =========================
// ROUTE LOADER
// =========================

if (themeConfig.routingLoader) {
  Router.events.on('routeChangeStart', () => {
    NProgress.start()
  })

  Router.events.on('routeChangeError', () => {
    NProgress.done()
  })

  Router.events.on('routeChangeComplete', () => {
    NProgress.done()
  })
}

// =========================
// GUARD
// =========================

const Guard = ({ children, authGuard, guestGuard }) => {
  if (guestGuard) {
    return <GuestGuard fallback={<Spinner />}>{children}</GuestGuard>
  }

  if (!guestGuard && !authGuard) {
    return <>{children}</>
  }

  return <AuthGuard fallback={<Spinner />}>{children}</AuthGuard>
}

// =========================
// APP
// =========================

const App = props => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props

  // =========================
  // LOAD RUNTIME ENV
  // =========================

  useEffect(() => {
    loadRuntimeConfig()
  }, [])

  // =========================
  // VARIABLES
  // =========================

  const contentHeightFixed = Component.contentHeightFixed ?? false

  const getLayout =
    Component.getLayout ??
    (page => (
      <UserLayout contentHeightFixed={contentHeightFixed}>
        {page}
      </UserLayout>
    ))

  const setConfig = Component.setConfig ?? undefined

  const authGuard = Component.authGuard ?? true

  const guestGuard = Component.guestGuard ?? false

  const aclAbilities = Component.acl ?? defaultACLObj

  // =========================
  // SOCKET
  // =========================

  const { socket } = useSocket({
    serverURL: getRuntimeEnv('NEXT_PUBLIC_SOCKET_SERVER_URL')
  })

  useEffect(() => {
    if (store && socket) {
      store.dispatch(updateConnection(socket))
    }
  }, [socket])

  // =========================
  // RENDER
  // =========================

  return (
    <Provider store={store}>
      <ConfirmProvider>
        <CacheProvider value={emotionCache}>
          <Head>
            <title>{themeConfig.templateName}</title>

            <meta
              name='description'
              content={themeConfig.templateName}
            />

            <meta
              name='keywords'
              content=''
            />

            <meta
              name='viewport'
              content='initial-scale=1, width=device-width'
            />
          </Head>

          <Script
            async
            src='https://platform.twitter.com/widgets.js'
            charset='utf-8'
          />

          <Script
            async
            src='https://www.instagram.com/embed.js'
          />

          <AuthProvider>
            <SettingsProvider
              {...(setConfig
                ? { pageSettings: setConfig() }
                : {})}
            >
              <SettingsConsumer>
                {({ settings }) => (
                  <ThemeComponent settings={settings}>
                    <DomainProvider>
                      <Guard
                        authGuard={authGuard}
                        guestGuard={guestGuard}
                      >
                        <AclGuard
                          aclAbilities={aclAbilities}
                          guestGuard={guestGuard}
                          authGuard={authGuard}
                        >
                          {getLayout(
                            <Component {...pageProps} />
                          )}
                        </AclGuard>
                      </Guard>

                      <ReactHotToast>
                        <Toaster
                          position={settings.toastPosition}
                          toastOptions={{
                            className: 'react-hot-toast'
                          }}
                        />
                      </ReactHotToast>
                    </DomainProvider>
                  </ThemeComponent>
                )}
              </SettingsConsumer>
            </SettingsProvider>
          </AuthProvider>
        </CacheProvider>
      </ConfirmProvider>
    </Provider>
  )
}

export default App

