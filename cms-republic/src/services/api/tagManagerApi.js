import { auth_axios } from '../config/apiConfig'

function userList(params, errorCallback) {
  let Url = `admin/get`

  return auth_axios
    .get(Url, { params: { ...params.paginationModel, ...params.filter } })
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

function getTags(searchValue, type, language = '', pagination, isActive = false) {
  let url = `tag`

  if (pagination?.page || pagination?.pageSize) {
    url += `?page=${pagination.page}&pageSize=${pagination.pageSize}`
  }

  if (type !== undefined) {
    url += `&type=${type}`
  }

  if (isActive) {
    url += `&isActive=${isActive}`
  } else {
    url += `&isActive=${isActive}`
  }

  if (searchValue !== undefined && searchValue) {
    url += `&search=${searchValue}`
  }

  return auth_axios
    .get(url)
    .then(response => {
      return response?.data
    })
    .catch(err => {
      return err
    })
}

function addTags(params, errorCallback) {
  let Url = `tag/add`

  return auth_axios
    .post(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function editTags(params) {
  let Url = `tag/update`

  return auth_axios
    .put(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function removeTags(payload) {
  let Url = `tag/${payload?.tagId}`

  return auth_axios
    .delete(Url)
    .then(response => {
      return response.data
    })
    .catch(err => {})
}

export { getTags, addTags, removeTags, editTags }
