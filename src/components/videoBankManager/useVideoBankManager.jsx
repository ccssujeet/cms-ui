import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useEffect, useState } from 'react'
import { GET_VIDEO_BANK_LIST, UPDATE_VIDEO_DETAILS } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'

import { toast } from 'react-hot-toast'
import { upload } from 'src/services/api/media'
import { successMsg } from 'src/helper/alert-message'
import useDebounce from '../../utils/UseDebounce'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { REQUEST_TYPE } from 'src/utils/Constants'

export const VIDEO_BANK_MODE = {
  SELECTION: 'SELECTION'
}

const useVideoBankManager = () => {
  
  // ** States
  const [videoBankListResponse, setVideoBankListResponse] = useState()
  const [rendered, setRendered] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [page, setPage] = useState(0)
  const [size] = useState(12)
  const [loading, setLoading] = useState(false)
  const [responseStatus, setResponseStatus] = useState()
  const [openMode, setOpenMode] = useState(REQUEST_TYPE.SAVE);
  const [openDialog, setOpenDialog] = useState(false);
  const [existingVideoDetails, setExistingVideoDetails] = useState(null);
  
  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const videoBankTranslation = useTranslation(MODULE.videoBank)

  // ** Methods
  const resetAndCloseModal = () => {
    setOpenDialog(false)
    setExistingVideoDetails(null)
    setOpenMode(REQUEST_TYPE.SAVE)
  }

  const handleSearch = event => {
    setSearchValue(event.target.value)
  }

  const getVideoBankList = () => {
    if (responseStatus === 'FAILED') return
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (page === 0) {
          setVideoBankListResponse(response?.data)
        } else {
          setVideoBankListResponse(prevValue => ({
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
      GET_VIDEO_BANK_LIST(page, size, searchValue),
      responseHandler,
      { 'Access-Control-Allow-Origin': '*' },
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
    )
  }

  const uploadThumbnailImage = async (fileDetails) => {
    try {
      const thumnailFormData = new FormData();
      thumnailFormData.append('file', fileDetails.thumbnailFile);
      thumnailFormData.append('name', fileDetails?.title)
      thumnailFormData.append('hidden', 1)
      const res = await upload(thumnailFormData)
      const { fileName, filePath } = res?.data

      return { fileName, filePath }

    } catch (e) {
      console.log(e)
    }
  }

  const videoUploadHandler = async (fileDetails, mode) => {
    try {
      const formData = new FormData();
  
      // Handle the thumbnail image upload
      if (fileDetails?.thumbnailFile) {
        const thumbnail = await uploadThumbnailImage(fileDetails, mode);
        formData.append('thumbnail', thumbnail?.filePath); // Thumbnail image
      }
  
      // Append the video file directly
      formData.append('file', fileDetails.videoFile);  // Video file (at the first index)
  
      // Append video metadata
      formData.append('title', fileDetails?.title);            // Video title
      formData.append('source', fileDetails?.source);          // Source of the video
      formData.append('description', fileDetails?.description); // Video description
      formData.append('tags', JSON.stringify(fileDetails?.tags) || [] ); // Tags related to the video
      formData.append('alt', fileDetails?.alt || fileDetails?.title);  // Alt text or fallback to the title
  
      // Append the default subtitle file
      if (fileDetails?.defaultSubtitle) {
        formData.append('defaultSubtitle', fileDetails.defaultSubtitle); // Subtitle file (at the first index)
      }
  
      const endpoint = 'video';

      // Upload the video file along with the form data
      const responses = await upload(
        formData, 
        () => {
          toast.error('Upload failed', { position: 'top-center' });
        }, 
        endpoint
      );
  
      if (responses) {
        toast.success('Video Uploaded Successfully', { position: 'top-center' });
        setExistingVideoDetails(null);
        
        // Refresh the video list
        getVideoBankList();
  
      }
    } catch (error) {

      // Handle errors during upload
      toast.error('Upload failed', { position: 'top-center' });
    } finally {

      // Reset and close the modal after the upload process is complete
      resetAndCloseModal();
    }
  };
  

  const updateImageDetails = async (fileDetails, mode) => {
    try {
      const responseHandler = {
        onResponseSuccess(response) {
          successMsg(response.message || 'Successfully Updated')
          resetAndCloseModal()
          setExistingVideoDetails(null)
          getVideoBankList()
        },
        onResponseFailed(error) {
          resetAndCloseModal()
        },
        onResponseError() {
          resetAndCloseModal()
        }
      }

      if (fileDetails?.thumbnailFile) {
        const thumbnail = await uploadThumbnailImage(fileDetails, mode)
        fileDetails.thumbnail = thumbnail?.filePath
      }

      putApiCall(
        UPDATE_VIDEO_DETAILS(existingVideoDetails?._id),
        fileDetails,
        responseHandler,
        {},
        { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
      )
    } catch (e) {
      resetAndCloseModal()
    }
  }

  const handleModalConfirm = (videoDetails, mode) => {
    if (mode === REQUEST_TYPE.UPDATE) {
       updateImageDetails(videoDetails , mode)
    }
    if (mode === REQUEST_TYPE.SAVE) {
      videoUploadHandler(videoDetails, mode)
    }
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
        getVideoBankList()
      }
    } else {
      setRendered(true)
    }
  }, [debouncedSearch])

  useEffect(() => {
    getVideoBankList()
  }, [page])

  return {
    videoBankListResponse,

    handleLoadMore,
    handleModalConfirm,

    handleSearch,
    searchValue,
    setSearchValue,

    openDialog,
    setOpenDialog, 
    
    existingVideoDetails, 
    setExistingVideoDetails,

    openMode,
    setOpenMode,

    loading,

    videoBankTranslation,
  }
}

export default useVideoBankManager
