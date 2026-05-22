import { toast } from 'react-hot-toast'
import client from './ApiClient'
import { ERROR_CODE } from 'src/utils/Constants'

const getConfig = (
  headers = {},
  userConfig = {}
) => ({
  ...userConfig,
  headers
})

export async function getApiCall(
  endPoint,
  responseHandler,
  headers = {},
  userConfig = {},
  disableFailureNotification = false
) {
  const config = getConfig(
    headers,
    userConfig
  )

  return client
    .get(endPoint, config)
    .then(response => {
      const { data } = response

      responseHandler?.onResponseSuccess(data)

      return data
    })
    .catch(err => {
      const { error, shouldShowDefaultError } =
        err || {}

      const { data } =
        error?.response || {}

      if (data?.message) {
        if (
          !disableFailureNotification &&
          shouldShowDefaultError
        ) {
          toast.dismiss()

          toast.error(data.message, {
            position: 'top-center'
          })
        }

        responseHandler?.onResponseFailed?.(
          data.errors || data.error
        )

        return Promise.reject(data)
      }

      toast.dismiss()

      toast.error(ERROR_CODE.DEFAULT.message, {
        position: 'top-center'
      })

      return Promise.reject(err)
    })
}

export const postApiCall = (
  endPoint,
  body,
  responseHandler,
  headers = {},
  userConfig = {},
  disableFailureNotification = false
) => {
  const config = getConfig(
    headers,
    userConfig
  )

  return client
    .post(endPoint, body, config)
    .then(response => {
      const { data } = response

      responseHandler?.onResponseSuccess(data)

      return data
    })
    .catch(err => {
      const { error, shouldShowDefaultError } =
        err || {}

      const { data } =
        error?.response || {}

      if (
        data?.message &&
        !disableFailureNotification &&
        shouldShowDefaultError
      ) {
        toast.dismiss()

        toast.error(data.message, {
          position: 'top-center'
        })
      }

      return Promise.reject(err)
    })
}

export const putApiCall = (
  endPoint,
  body,
  responseHandler,
  headers = {},
  userConfig = {},
  disableFailureNotification = false
) => {
  const config = getConfig(
    headers,
    userConfig
  )

  return client
    .put(endPoint, body, config)
    .then(response => {
      const { data } = response

      responseHandler?.onResponseSuccess(data)

      return data
    })
    .catch(err => {
      const { error, shouldShowDefaultError } =
        err || {}

      const { data } =
        error?.response || {}

      if (
        data?.message &&
        !disableFailureNotification &&
        shouldShowDefaultError
      ) {
        toast.dismiss()

        toast.error(data.message, {
          position: 'top-center'
        })
      }

      return Promise.reject(err)
    })
}

export const deleteApiCall = (
  endPoint,
  responseHandler,
  headers = {},
  userConfig = {},
  disableFailureNotification = false
) => {
  const config = getConfig(
    headers,
    userConfig
  )

  return client
    .delete(endPoint, config)
    .then(response => {
      const { data } = response

      responseHandler?.onResponseSuccess(data)

      return data
    })
    .catch(err => {
      const { error, shouldShowDefaultError } =
        err || {}

      const { data } =
        error?.response || {}

      if (
        data?.message &&
        !disableFailureNotification &&
        shouldShowDefaultError
      ) {
        toast.dismiss()

        toast.error(data.message, {
          position: 'top-center'
        })
      }

      return Promise.reject(err)
    })
}