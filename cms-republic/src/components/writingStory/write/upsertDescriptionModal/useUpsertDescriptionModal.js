import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { v4 as uuid } from 'uuid'
import { SAVE_MODE } from 'src/utils/Constants'

export const useUpsertDescriptionModal = props => {
  // ** Props
  const { mode, descriptionDetails, setDescriptionDetails, handleClose, selectedDescriptionDetails } = props

  //   ** States
  const [editorDescription, setEditorDescription] = useState(selectedDescriptionDetails?.text ?? '')

  // ** Methods
  const onSubmit = formData => {
    if (mode === SAVE_MODE.CREATE) {
      let updatedDescriptionDetails = [
        {
          id: uuid(),
          header: formData.descriptionTitle,
          text: editorDescription,
          updatedAt: new Date()
        },
        ...descriptionDetails
      ]

      setDescriptionDetails(updatedDescriptionDetails)
    } else if (mode === SAVE_MODE.UPDATE) {
      const updatedDescription = {
        ...selectedDescriptionDetails,
        header: formData.descriptionTitle,
        text: formData.descriptionBody ?? editorDescription ?? selectedDescriptionDetails?.text,
        updatedAt: new Date()
      }

      let updatedDescriptionDetails = descriptionDetails.map(eachDescription => {
        if (
          (eachDescription?._id ?? eachDescription?.id) ===
          (selectedDescriptionDetails?._id ?? selectedDescriptionDetails?.id)
        ) {
          return updatedDescription
        } else {
          return eachDescription
        }
      })

      setDescriptionDetails(updatedDescriptionDetails)
    }

    resetValues()
    handleClose()
  }

  const resetValues = () => {
    reset(() => ({
      descriptionTitle: '',
      descriptionBody: ''
    }))
  }

  useEffect(() => {
    if (selectedDescriptionDetails) {
      setValue('descriptionTitle', selectedDescriptionDetails?.header)
      setValue('descriptionBody', selectedDescriptionDetails?.text)
    }
  }, [selectedDescriptionDetails])

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm()

  return {
    control,
    handleSubmit,
    errors,
    resetValues,
    onSubmit,

    setEditorDescription
  }
}
