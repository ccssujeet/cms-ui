import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { SAVE_MODE } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'

const useUpsertMediaItemsModal = props => {
  // ** Props
  const { mode, details, setDetails, selectedDetails, handleClose } = props

  // ** States
  const [mediaModalType, setMediaModalType] = useState()
  const [pickedMedia, setPickedMedia] = useState()

  // ** Methods
  const onSubmit = formData => {
    if (mode === SAVE_MODE.CREATE) {
      let updatedDetails = details.concat({
        id: uuid(),
        title: formData.title,
        image: formData.image
      })

      setDetails(updatedDetails)
    } else if (mode === SAVE_MODE.UPDATE) {
      const updatedDetails = {
        title: formData.title,
        image: formData.image
      }

      let finalUpdatedDetails = details.map(eachItem =>
        eachItem?.id === selectedDetails?.id ? updatedDetails : eachItem
      )
      setDetails(finalUpdatedDetails)
    }

    resetValues()
    handleClose()
  }

  const handleMediaModalClose = () => {
    setMediaModalType(undefined)
  }

  const handleImageUpload = () => {
    setValue('image', pickedMedia?.image?.filePath)
    setMediaModalType(undefined)
  }

  const resetValues = () => {
    reset(() => ({
      title: '',
      image: ''
    }))
  }

  //  ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm()

  useEffect(() => {
    if (selectedDetails) {
      setValue('title', selectedDetails?.title)
      setValue('image', selectedDetails?.image)
    }
  }, [selectedDetails])

  return {
    control,
    handleSubmit,
    errors,
    resetValues,
    setValue,
    onSubmit,

    mediaModalType,
    setMediaModalType,

    handleImageUpload,
    handleMediaModalClose,

    pickedMedia,
    setPickedMedia
  }
}

export default useUpsertMediaItemsModal
