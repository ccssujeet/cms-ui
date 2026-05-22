import { auth_axios_ef } from '../config/apiConfig'

async function upload(params, errorCallback, url = 'file/upload-document') {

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

function getFiles(params, errorCallback) {
  let Url = `file/document`

  return auth_axios_ef
    .get(Url, { params: { ...params.paginationModel, ...params.filter } })
    .then(response => {
      return response.data
    })
    .catch(err => {
      if (errorCallback) errorCallback(err)
    })
}

export { upload, getFiles as fileList   }
