import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useEffect, useState } from 'react'
import { GET_IMAGE_BANK_LIST, UPDATE_IMAGE_DETAILS } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'

import { toast } from 'react-hot-toast'
import { upload } from 'src/services/api/media'
import { successMsg } from 'src/helper/alert-message'
import useDebounce from '../../utils/UseDebounce'
import { IMAGE_ASPECT_RATIO, REQUEST_TYPE, SAVE_MODE, UPLOAD_TYPE } from '../../utils/Constants'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { renameBlob } from 'src/utils'
import { useAuth } from 'src/hooks/useAuth'

const useImageBank = (props) => {

  // ** Props
  const { imageTypeOptions } = props

  // ** States
  const [saveMode, setSaveMode] = useState()
  const [validateOnBulkUpload, setValidateOnBulkUpload] = useState()
  const [imageBankListResponse, setImageBankListResponse] = useState()
  const [rendered, setRendered] = useState(false)
  const [files, setFiles] = useState([])
  const [imageUploadType, setImageUploadType] = useState(undefined)
  const [selectedImage, setSelectedImage] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [page, setPage] = useState(0)
  const [size] = useState(12)
  const [loading, setLoading] = useState(false)
  const [responseStatus, setResponseStatus] = useState()
  const [uploadImageDetailsLoader, setUploadImageDetailsLoader] = useState(false)
  const [uploadImageType, setUploadImageType] = useState(undefined)
  const [imageType, setImageType] = useState(imageTypeOptions?.[0]?.value)

  const { role } = useAuth()?.user

  const [uploadRatio, setUploadRatio] = useState({
    '16_9': null,
    '1_1': null,
    '4_3': null,
    '3_4': null,
    '9_16': null
  })

  // ** Custom hooks

  const debouncedSearch = useDebounce(searchValue, 1000)
  const imageBankTranslation = useTranslation(MODULE.imageBank)

  // ** Methods

  const handleImageViewDetails = imageDetails => {
    setImageUploadType(UPLOAD_TYPE.IMAGE_DETAILS)
    setSaveMode(SAVE_MODE.UPDATE)
    setSelectedImage(imageDetails)
  }

  const resetAndCloseModal = () => {
    setImageUploadType(undefined)
    setSaveMode()
    setFiles([])
    setUploadImageDetailsLoader(false)
  }

  const handleSearch = event => {
    setSearchValue(event.target.value)
  }

  const getImageBankList = () => {
    if (responseStatus === 'FAILED') return
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (page === 0) {
          setImageBankListResponse(response?.data)
        } else {
          setImageBankListResponse(prevValue => ({
            ...response?.data,
            data: prevValue?.data?.concat(response?.data?.data)
          }))
        }
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
        setResponseStatus('FAILED')
        setPage(prevValue => prevValue - 1)
      },
      onResponseError() {
        setLoading(false)
        setResponseStatus('FAILED')
        setPage(prevValue => prevValue - 1)
      }
    }

    getApiCall(
      GET_IMAGE_BANK_LIST(page, size, searchValue, imageType),
      responseHandler,
      { 'Access-Control-Allow-Origin': '*' },
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
    )
  }

  const performBulkImgUpload = async (hiddenValue = 0) => {
    setUploadImageDetailsLoader(true)
    try {
      const uploadPromises = files.map(fileDetails => {
        const formData = new FormData()
        fileDetails.files.map(file => {
          const fileType = file?.file?.name?.split('.').pop() || 'webp'
          file.file = renameBlob(file.file, fileDetails?.alt || fileDetails?.title, fileType)
          if (!file?.file?.type) {
            file.file.type = 'image/webp'
          }
          formData.append([file?.aspectRatio.key], file.file)
        })
        formData.append('file', fileDetails?.file)
        formData.append('title', fileDetails?.title)
        formData.append('source', fileDetails?.source)
        formData.append('caption', fileDetails?.caption)
        formData.append('keyword', fileDetails?.keyword)
        formData.append('alt', fileDetails?.alt || fileDetails?.title)
        formData.append('imageType', 'VERSION')

        return upload(formData)

      })

      // Execute all upload promises concurrently
      const responses = await Promise.all(uploadPromises)
      if (responses) {
        toast.success('Image Uploaded', { position: 'top-center' })
        getImageBankList()
        setFiles([])
      }
    } catch (error) {
      toast.error('Upload failed', { position: 'top-center' })
    } finally {
      resetAndCloseModal()
    }
  }

  const updateImageDetails = (values, replacementImages = {}, setReplacedFilesObject) => {
    try {
      setUploadImageDetailsLoader(true)
      const formData = new FormData()
      if (replacementImages && Object.values(replacementImages).length) {
        const ratiosArray = Object.keys(IMAGE_ASPECT_RATIO)
        Object.keys(replacementImages).map(ratio => {
          if (ratiosArray.includes(ratio) && replacementImages[ratio]) {
            formData.append([ratio], replacementImages[ratio])
          }
        })
      }
      formData.append('title', values?.title)
      formData.append('source', values?.source)
      formData.append('caption', values?.caption)
      formData.append('keyword', values?.keyword)
      formData.append('alt', values?.alt)

      const resetState = () => {
        if (setReplacedFilesObject) {
          setReplacedFilesObject(undefined)
        }
      }

      const responseHandler = {
        onResponseSuccess(response) {
          successMsg(response.message || 'Successfully Updated')
          resetAndCloseModal()
          resetState()
        },
        onResponseFailed(error) {
          resetAndCloseModal()
          resetState()
        },
        onResponseError() {
          resetAndCloseModal()
          resetState()
        }
      }

      putApiCall(
        UPDATE_IMAGE_DETAILS(selectedImage?.id),
        formData,
        responseHandler,
        {},
        { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
      )
    } catch (e) {
      resetAndCloseModal()
    }
  }

  const handleModalConfirm = (action, values, replacementImages, setReplacedFilesObject) => {
    if (action === REQUEST_TYPE.SAVE) {
      performBulkImgUpload()
    } else if (action === REQUEST_TYPE.UPDATE) {
      updateImageDetails(values, replacementImages, setReplacedFilesObject)
    }
  }

  const handleModalClose = () => {
    setImageUploadType(undefined)
    setFiles([])
    setSaveMode()
    setSelectedImage('')
    setValidateOnBulkUpload(false)
    setUploadImageType(undefined)
  }

  const handleLoadMore = () => {
    setPage(prevValue => prevValue + 1)
  }

  // Hooks
  useEffect(() => {
    if (rendered) {
      if (page !== 0) {
        setPage(0)
      } else {
        getImageBankList()
      }
    } else {
      setRendered(true)
    }
  }, [debouncedSearch])

  useEffect(() => {
    getImageBankList()
  }, [page, imageType])

  return {
    getImageBankList,
    imageBankListResponse,

    handleModalClose,
    handleModalConfirm,
    handleLoadMore,

    handleSearch,
    handleImageViewDetails,

    searchValue,
    setSearchValue,

    selectedImage,

    imageUploadType,
    setImageUploadType,

    saveMode,
    setSaveMode,

    files,
    setFiles,

    setPage,

    uploadImageType,
    setUploadImageType,

    loading,

    validateOnBulkUpload,
    setValidateOnBulkUpload,

    uploadImageDetailsLoader,
    imageBankTranslation,

    uploadRatio,
    setUploadRatio,

    imageType,
    setImageType,
    role
  }
}

export default useImageBank
