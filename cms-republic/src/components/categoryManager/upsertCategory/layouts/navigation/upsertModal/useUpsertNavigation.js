import { useForm } from 'react-hook-form'
import { formField } from './constants'
import { useEffect, useState } from 'react'
import { SAVE_MODE } from 'src/utils/Constants'

const useUpsertNavigation = props => {
  // ** Props
  const { mode, addNavigation, updateNavigation, handleClose, selectedNav } = props

  // ** Variables
  const defaultValues = {
    [formField?.title?.name]: '',
    [formField?.redirectUrl?.name]: '',
    [formField?.doFollow?.name]: false,
    [formField?.openInNewTab?.name]: true
  }

  // ** Methods
  const upsertNavigation = navigationInfo => {
    if (addNavigation && mode === SAVE_MODE.CREATE) {
      addNavigation(navigationInfo)
    } else if (updateNavigation && mode === SAVE_MODE.UPDATE) {
      updateNavigation(navigationInfo)
    }
  }

  const handleModalClose = () => {
    if (handleClose) {
      handleClose()
    }
  }

  const initializeFormFields = () => {
    setValue(formField?.title?.name, selectedNav?.[formField?.title?.name])
    setValue(formField?.redirectUrl?.name, selectedNav?.[formField?.redirectUrl?.name])
    setValue(formField?.doFollow?.name, selectedNav?.[formField?.doFollow?.name])
    setValue(formField?.openInNewTab?.name, selectedNav?.[formField?.openInNewTab?.name])
  }

  const resetOnLoad = () => {
    reset(defaultValues)
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({ defaultValues })

  useEffect(() => {
    if (mode) {
      resetOnLoad()
      if (mode === SAVE_MODE.UPDATE && selectedNav) {
        initializeFormFields()
      }
    }
  }, [mode, selectedNav])

  return {
    control,
    handleSubmit,
    errors,
    reset,

    upsertNavigation,
    handleModalClose
  }
}

export default useUpsertNavigation
