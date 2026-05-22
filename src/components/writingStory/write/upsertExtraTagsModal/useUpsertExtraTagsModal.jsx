import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { v4 as uuid } from 'uuid'
import { SAVE_MODE } from 'src/utils/Constants'

export const useUpsertExtraTagsModal = props => {
  // ** Props
  const { mode, extraTags, setExtraTags, handleClose, selectedExtraTag, handleUpsertTags, id } = props

  // ** Methods
  const onSubmit = formData => {
    if (mode === SAVE_MODE.CREATE) {
      let updatedExtraTagsDetails = [
        {
          id: uuid(),
          title: formData.title,
          url: formData.url,
          updatedAt: new Date()
        },
        ...extraTags
      ]

      setExtraTags(updatedExtraTagsDetails)
      if (handleUpsertTags) {
        handleUpsertTags(id, updatedExtraTagsDetails)
      }
    } else if (mode === SAVE_MODE.UPDATE) {
      const currentTag = {
        ...selectedExtraTag,
        title: formData.title,
        url: formData.url,
        updatedAt: new Date()
      }

      let updatedTags = extraTags.map(eachTag => {
        if (
          (eachTag?._id ?? eachTag?.id) ===
          (selectedExtraTag?._id ?? selectedExtraTag?.id)
        ) {
          return currentTag
        } else {
          return eachTag
        }
      })

      setExtraTags(updatedTags)
      if (handleUpsertTags) {
        handleUpsertTags(id, updatedTags)
      }
    }

    resetValues()
    handleClose()
  }

  const resetValues = () => {
    reset(() => ({
      title: '',
      url: ''
    }))
  }

  useEffect(() => {
    if (selectedExtraTag) {
      setValue('title', selectedExtraTag?.title)
      setValue('url', selectedExtraTag?.url)
    }
  }, [selectedExtraTag])

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm()

  return {
    control, errors, handleSubmit, onSubmit, resetValues
  }
}
