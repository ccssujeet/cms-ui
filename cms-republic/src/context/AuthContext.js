// ** React Imports
import {
  createContext,
  useEffect,
  useState,
  useCallback
} from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** Config
import authConfig from 'src/configs/auth'

// ** Redux
import { useDispatch } from 'react-redux'
import {
  updateAuthToken,
  updateUserData
} from 'src/store/apps/authentication/slice'

// ** API
import {
  getApiCall,
  postApiCall
} from 'src/services/http/HttpClient'

import {
  LOGIN,
  USER_DETAILS
} from 'src/services/http/EndPoints'

// ** Utils
import { PATH } from 'src/router/Path'
import { getDomainList } from 'src/components/writingStory/utils'
import { STATIC_DOMAINS } from 'src/utils/Constants'
import { updateDomains } from 'src/store/apps/domain/slice'
import { store } from 'src/store'

// ** Defaults
const defaultProvider = {
  user: null,
  loading: true,
  setUser: () => null,
  setLoading: () => false,
  login: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  refreshUser: () => Promise.resolve()
}

const AuthContext = createContext(defaultProvider)

const AuthProvider = ({ children }) => {
  // ** States
  const [user, setUser] = useState(
    defaultProvider.user
  )

  const [loading, setLoading] = useState(
    defaultProvider.loading
  )

  const [verifySuccessful, setVerifySuccessful] =
    useState(false)

  const dispatch = useDispatch()

  // ** Hooks
  const router = useRouter()

  // ** Logout
  const clearLocalStorageAndLogout = () => {
    localStorage.clear()

    dispatch(updateAuthToken(''))
    dispatch(updateUserData({}))

    setUser(null)
    setLoading(false)

    if (
      router?.pathname !== PATH.LOGIN &&
      router?.pathname !== PATH.LOGOUT
    ) {
      router.replace(PATH.LOGIN)
    }
  }

  const handleLogout = () => {
    clearLocalStorageAndLogout()
  }

  // ** Domains
  const getDomainsAndUpdateState =
    async () => {
      try {
        const domains =
          await getDomainList()

        store.dispatch(
          updateDomains([
            ...domains,
            ...STATIC_DOMAINS
          ])
        )
      } catch (error) {
        console.error(
          'Error fetching domains:',
          error
        )
      }
    }

  // ** Refresh User
  const refreshUser = useCallback(async () => {
    return new Promise((resolve, reject) => {
      const responseHandler = {
        onResponseSuccess(response) {
          if (response?.data) {
            dispatch(
              updateUserData(response.data)
            )

            setUser(response.data)

            resolve(response.data)
          } else {
            reject(
              new Error(
                'No data received'
              )
            )
          }
        },

        onResponseFailed(error) {
          console.error(
            'Failed to refresh user:',
            error
          )

          reject(error)
        },

        onResponseError() {
          reject(
            new Error(
              'Error refreshing user'
            )
          )
        }
      }

      getApiCall(
        USER_DETAILS,
        responseHandler
      )
    })
  }, [dispatch])

  // ** Init Auth
  const initAuth = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (response?.data) {
          if (
            response?.data?.accessToken
          ) {
            dispatch(
              updateAuthToken(
                response.data.accessToken
              )
            )
          }

          dispatch(
            updateUserData(response.data)
          )

          setUser(response.data)

          getDomainsAndUpdateState()

          setLoading(false)
        } else {
          clearLocalStorageAndLogout()
        }
      },

      onResponseFailed(error) {
        console.error(
          'Auth Failed:',
          error
        )

        setLoading(false)

        clearLocalStorageAndLogout()
      },

      onResponseError() {
        console.error(
          'Auth Error'
        )

        setLoading(false)

        clearLocalStorageAndLogout()
      }
    }

    getApiCall(
      USER_DETAILS,
      responseHandler
    )
  }

  // ** Login
  const handleLogin = (
    requestBody,
    errorCallback
  ) => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (
          response?.data?.accessToken
        ) {
          localStorage.setItem(
            authConfig.storageTokenKeyName,
            response.data.accessToken
          )

          dispatch(
            updateAuthToken(
              response.data.accessToken
            )
          )

          dispatch(
            updateUserData(
              response.data.user
            )
          )

          setUser({
            ...response.data.user
          })

          getDomainsAndUpdateState()

          setVerifySuccessful(true)

          setLoading(false)
        } else {
          setLoading(false)

          errorCallback()
        }
      },

      onResponseFailed(error) {
        console.error(
          'Login Failed:',
          error
        )

        localStorage.clear()

        setLoading(false)

        errorCallback()
      },

      onResponseError() {
        console.error(
          'Login Error'
        )

        localStorage.clear()

        setLoading(false)

        errorCallback()
      }
    }

    postApiCall(
      LOGIN,
      requestBody,
      responseHandler
    )
  }

  // ** Initial Auth Check
  useEffect(() => {
    // LOGIN PAGE pe auth mat chalao
    if (
      router.pathname === PATH.LOGIN
    ) {
      setLoading(false)

      return
    }

    const storedToken =
      window.localStorage.getItem(
        authConfig.storageTokenKeyName
      )

    if (storedToken) {
      initAuth()
    } else {
      setLoading(false)
    }
  }, [router.pathname])

  // ** Redirect After Login
  useEffect(() => {
    if (
      verifySuccessful &&
      user
    ) {
      const returnUrl =
        router.query.returnUrl

      let redirectURL =
        returnUrl &&
        returnUrl !== '/'
          ? returnUrl
          : '/'

      // HR redirects
      if (
        user?.accountType ===
        'RECRUITER'
      ) {
        redirectURL =
          PATH.CAREER_APPLICANT_LIST
      } else if (
        user?.accountType ===
          'HR' ||
        user?.accountType ===
          'HR_ADMIN'
      ) {
        redirectURL = PATH.CAREER
      }

      router
        .replace(redirectURL)
        .then(() => {
          window.location.reload()
        })

      setVerifySuccessful(false)
    }
  }, [
    verifySuccessful,
    user,
    router
  ])

  const values = {
    user,
    loading,
    setUser,
    setLoading,
    login: handleLogin,
    logout: handleLogout,
    refreshUser
  }

  return (
    <AuthContext.Provider
      value={values}
    >
      {children}
    </AuthContext.Provider>
  )
}

export {
  AuthContext,
  AuthProvider
}