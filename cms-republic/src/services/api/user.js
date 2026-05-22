import { auth_axios, axios } from '../config/apiConfig'

//All the User Api call will Happen here.

function checkAvailable(params, errorCallback) {
  let Url = `admin/check-available`

  return auth_axios
    .post(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function userLogin(params, errorCallback) {
  let Url = `admin/login`

  return axios
    .post(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function userList(params, errorCallback) {
  let Url = `admin/get?fields=lastName,accountType,firstName,email,status,domain`

  return auth_axios
    .get(Url, { params: { ...params.paginationModel, ...params.filter, ...{ email: params.searchValue } } })
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function getObject(objectId) {
  let Url = `admin/${objectId}`

  return auth_axios
    .get(Url)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function userUpdate(objectId, params, errorCallback) {
  let Url = `admin/${objectId}`

  return auth_axios
    .put(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function userAdd(params, errorCallback) {
  let Url = `admin/create`

  return auth_axios
    .post(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function deleteObject(objectId) {
  let Url = `admin/${objectId}`

  return auth_axios
    .delete(Url)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function getAlladminList(errorCallback) {
  let Url = `admin/get-all`

  return auth_axios
    .get(Url)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

export {
  userLogin as login,
  userList,
  userAdd,
  getObject,
  userUpdate,
  deleteObject,
  getAlladminList,
  checkAvailable
}
