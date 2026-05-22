// ** React Imports
import { useEffect } from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** Hooks Import
import { useAuth } from 'src/hooks/useAuth'
import { PATH } from 'src/router/Path'

const AuthGuard = props => {
  const { children, fallback } = props
  const auth = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!router.isReady) {
      return
    }

    // FIX: Prevent infinite redirect loop on login page
    if (
      router.pathname !== PATH.LOGIN &&
      auth.user === null &&
      !window.localStorage.getItem('userData')
    ) {
      if (router.asPath !== '/') {
        router.replace({
          pathname: PATH.LOGIN,
          query: { returnUrl: router.asPath }
        })
      } else {
        router.replace(PATH.LOGIN)
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.route])

  if (auth.loading || auth.user === null) {
    return fallback
  }

  return <>{children}</>
}

export default AuthGuard