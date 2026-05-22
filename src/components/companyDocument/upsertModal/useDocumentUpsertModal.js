import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { POST_FILE, UPDATE_DOCUMENT_FILE } from 'src/services/http/EndPoints'

import { SAVE_MODE } from 'src/utils/Constants'
import { documentformFields } from './Constants'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { toast } from 'react-hot-toast'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const usePlayListUpsert = props => {
  // ** Props
  const { mode, documentDetails, defaultValue, getDocumentList, handleUpsertDocumentModalClose } = props


  // ** States

  // ** Custom hooks
  const documentTranslation = useTranslation(MODULE.companyDocument)

  // ** Variables
  const defaultValues = {
    [documentformFields.title.name]: '',
    [documentformFields.file.name]: {},
    [documentformFields.description.name]: '',
    [documentformFields.hidden.name]: false
  }


  const closeUpsertModalHandler = () => {
     handleUpsertDocumentModalClose()
     resetHandler()
  }



  const generateRequestBody = formData => {
    return {
      title: formData.title,
      description: formData.description,
      file: formData.file,
      hidden: formData.hidden ?? false,
    }
  }

  const resetHandler = () => {
    reset(defaultValues)
  }

  const onSubmit = formData => {
    if (mode === SAVE_MODE.CREATE) {
      const responseHandler = {
        onResponseSuccess(response) {
           closeUpsertModalHandler()
           getDocumentList()
         
          toast.success('Playlist created successfully')
        }
      }



      postApiCall(POST_FILE, generateRequestBody(formData), responseHandler,{ 'Content-Type': 'multipart/form-data', "Access-Control-Allow-Origin": "*" },{ baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') })

    } else if (mode === SAVE_MODE.UPDATE) {
      const responseHandler = {
        onResponseSuccess(response) {
          closeUpsertModalHandler()
          getDocumentList()
          toast.success('Playlist updated successfully')
        }
      }


      putApiCall(UPDATE_DOCUMENT_FILE(documentDetails?._id), generateRequestBody(formData), responseHandler,{ 'Content-Type': 'multipart/form-data', "Access-Control-Allow-Origin": "*" },{ baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') })
    }
  }

  const setInitialvalues = () => {
    setValue(documentformFields.title.name, documentDetails?.title)
    setValue(documentformFields.description.name, documentDetails?.description)
    setValue(documentformFields.hidden.name, Boolean(documentDetails?.hidden))
    if (documentDetails?.fileName) {
      setValue(documentformFields.file.name, {
        name: documentDetails?.fileName,
        url: documentDetails?.url
      })
    }
  }



  const setInitialValues = () => {
    setInitialvalues()
  }

  // ** Hooks
  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
    reset,
    setValue,
    clearErrors
  } = useForm({ defaultValues })

  useEffect(() => {
    if (documentDetails) {
      setInitialValues()
    }
  }, [mode, documentDetails])


  return {

    control,
    errors,
    handleSubmit,
    watch,
    reset,
    onSubmit,
    setValue,
    closeUpsertModalHandler,

    documentTranslation
  }
}

export default usePlayListUpsert
