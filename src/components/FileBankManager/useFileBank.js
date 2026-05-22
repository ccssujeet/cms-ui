import { getRuntimeEnv } from 'src/utils/runtimeEnv'
// useFileBank.js
import { useState, useEffect } from 'react'
import { GET_FILE_BANK_LIST, UPDATE_FILE_DETAILS } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'
import { toast } from 'react-hot-toast'
import { uploadFile } from 'src/services/api/fileManager' // your file upload API function
import { successMsg } from 'src/helper/alert-message'
import useDebounce from '../../utils/UseDebounce'
import { REQUEST_TYPE, SAVE_MODE, UPLOAD_TYPE } from 'src/utils/Constants'
import { useAuth } from 'src/hooks/useAuth'

const useFileBank = (props) => {
// ** Props
const { imageTypeOptions } = props

  // ** States
  const [saveMode, setSaveMode] = useState()
  const [fileBankListResponse, setFileBankListResponse] = useState()
  const [files, setFiles] = useState([])
  const [selectedFile, setSelectedFile] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [page, setPage] = useState(0)
  const [size] = useState(12)
  const [loading, setLoading] = useState(false)
  const [uploadFileDetailsLoader, setUploadFileDetailsLoader] = useState(false)

  const debouncedSearch = useDebounce(searchValue, 1000)
  const { role } = useAuth()?.user

  // ** Methods

  const performBulkFileUpload = async () => {
    setUploadFileDetailsLoader(true)
    try {
      const uploadPromises = files.map(fileDetails => {
        const formData = new FormData()
        formData.append('file', fileDetails.file)
        formData.append('title', fileDetails.title)
        formData.append('description', fileDetails.description)

        return uploadFile(formData)
      })

      // Execute all upload promises concurrently
      const responses = await Promise.all(uploadPromises)
      if (responses) {
        toast.success('File Uploaded', { position: 'top-center' })
        getFileBankList()
        setFiles([])
      }
    } catch (error) {
      toast.error('Upload failed', { position: 'top-center' })
    } finally {
      setUploadFileDetailsLoader(false)
    }
  }

  const updateFileDetails = (values) => {
    setUploadFileDetailsLoader(true)
    const formData = new FormData()
    formData.append('title', values?.title)
    formData.append('description', values?.description)

    const responseHandler = {
      onResponseSuccess(response) {
        successMsg(response.message || 'Successfully Updated')
        setSelectedFile('')
        setUploadFileDetailsLoader(false)
      },
      onResponseFailed() {
        setUploadFileDetailsLoader(false)
      },
      onResponseError() {
        setUploadFileDetailsLoader(false)
      }
    }

    putApiCall(
      UPDATE_FILE_DETAILS(selectedFile?.id),
      formData,
      responseHandler,
      {},
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_FILE_URL') }
    )
  }

  const handleModalConfirm = (action, values) => {
    if (action === REQUEST_TYPE.SAVE) {
      performBulkFileUpload()
    } else if (action === REQUEST_TYPE.UPDATE) {
      updateFileDetails(values)
    }
  }

  const handleSearch = event => {
    setSearchValue(event.target.value)
  }



  return {
    getFileBankList,
    fileBankListResponse,
    handleModalConfirm,
    handleSearch,
    searchValue,
    setSearchValue,
    selectedFile,
    setSelectedFile,
    files,
    setFiles,
    setPage,
    loading,
    uploadFileDetailsLoader,
    role
  }
}

export default useFileBank
