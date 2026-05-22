import { auth_axios, axios } from '../config/apiConfig'

// ** Next Import
import { useRouter } from 'next/router'

// ** Hooks Import
import { useAuth } from 'src/hooks/useAuth'

//All the User Api call will Happen here.

function List(params, errorCallback) {
  let Url = `module`

  return auth_axios
    .get(Url, { params: { ...params.paginationModel, ...params.filter } })
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}


function Add(params, errorCallback) {
  let Url = `module/add`

  return auth_axios
    .post(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}


function update(objectId , params, errorCallback) {
  let Url = `module/${objectId}`

  return auth_axios
    .put(Url, params)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}


function deleteObject(objectId) {

  let Url = `module/${objectId}`

  return auth_axios
    .delete(Url)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

export { List, Add, deleteObject, update }
