import { auth_axios_ef } from '../config/apiConfig'

async function upload(params, errorCallback, url = 'file/uploadImage') {

  let headers = {
    'Content-Type': 'multipart/form-data'
  }

  return auth_axios_ef
    .post(url, params, headers)
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

function getImages(params, errorCallback) {
  let Url = `file/images`

  return auth_axios_ef
    .get(Url, { params: { ...params.paginationModel, ...params.filter } })
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

export { upload, getImages as imageList }
