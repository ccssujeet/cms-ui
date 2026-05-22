import axios from 'axios'
import toast from 'react-hot-toast'
import { ERROR_CODE } from 'src/utils/Constants'
import { store } from 'src/store'
import axiosRetry from 'axios-retry'
import { isNonEmptyObject } from 'src/utils'
import { PATH } from 'src/router/Path'

// apiConfig se fetch wala function import karo
import { loadRuntimeConfig } from '../config/apiConfig'

const client = axios.create()

axiosRetry(client, {
  retries: 0,
  retryDelay: axiosRetry.exponentialDelay,
  shouldResetTimeout: true
})

client.interceptors.request.use(
  async config => {
    // Agar baseURL set nahi hai toh pehle fetch karo
    if (!client.defaults.baseURL) {
      await loadRuntimeConfig()
      config.baseURL = axios.defaults.baseURL
      client.defaults.baseURL = axios.defaults.baseURL
    }

    if (!config?.headers) config.headers = {}
    const auth = store?.getState()?.auth

    if (auth) {
      const accessToken = localStorage?.getItem('accessToken') || auth?.authToken
      if (accessToken && config?.headers?.authorization !== false) {
        config.headers['Authorization'] = `Bearer ${accessToken}`
      }
      if (auth?.userData) {
        const lang = typeof auth?.userData === 'string'
            ? JSON.parse(auth?.userData)?.domain?.[0]
            : auth?.userData?.domain?.[0]
        if (config?.headers?.lang !== false) config.headers['lang'] = lang
      }
    }
    return config
  },
  error => {
    const errorCode = ERROR_CODE[error?.code]
    const requestError = error?.request
    if (errorCode) {
      toast.dismiss()
      toast.error(
        requestError?.data?.message || requestError?.data?.error || ERROR_CODE[error?.code]?.message || ERROR_CODE.DEFAULT.message,
        { position: 'top-center' }
      )
    }
    return Promise.reject({ shouldShowDefaultError: errorCode === undefined, error })
  }
)

client.interceptors.response.use(
  response => response,
  error => {
    if (error?.response?.status == 400 && error?.response?.data?.message?.name === 'JsonWebTokenError') {
      localStorage.clear()
      window.location.replace(PATH.LOGIN)
      return Promise.reject({ shouldShowDefaultError: true, error })
    }
    const errorCode = ERROR_CODE[error?.code]
    const responseError = error?.response

    if (errorCode) {
      if (isNonEmptyObject(responseError?.data?.error)) {
        Object.values(responseError?.data?.error).forEach(errorMessage => {
          toast.error(errorMessage, { position: 'top-center', autoClose: 5000 })
        })
      } else {
        toast.dismiss()
        toast.error(
          responseError?.data?.message || responseError?.data?.error || ERROR_CODE[error?.code]?.message || ERROR_CODE.DEFAULT.message,
          { position: 'top-center', autoClose: 5000 }
        )
      }
    }
    return Promise.reject({ shouldShowDefaultError: errorCode === undefined, error })
  }
)

export default client