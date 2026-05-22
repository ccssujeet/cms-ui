import { useState } from 'react'
import { v4 as uuid } from 'uuid'
import { NAVIGATION_BAR_TYPE, formField } from '../upsertModal/constants'
import { SAVE_MODE } from 'src/utils/Constants'
import { useConfirm } from 'material-ui-confirm'
import toast from 'react-hot-toast'

const useSubNav = props => {
  // ** Props
  const { list, setSelectedCategoryInfo } = props

  // ** States
  const [mode, setMode] = useState()
  const [selectedSubNav, setSelectedSubNav] = useState()

  // Hooks
  const confirm = useConfirm()

  // ** Methods
  const handleOnEdit = navigationInfo => {
    setSelectedSubNav(navigationInfo)
    setMode(SAVE_MODE.UPDATE)
  }

  const handleOnClose = () => {
    setMode()
  }

  const addNavigation = navigationInfo => {
    setSelectedCategoryInfo(prevValue => ({
      ...prevValue,
      [NAVIGATION_BAR_TYPE.SUB.key]: [
        ...prevValue?.[NAVIGATION_BAR_TYPE.SUB.key],
        {
          key: uuid(),
          title: navigationInfo?.[formField.title.name],
          url: navigationInfo?.[formField.redirectUrl.name],
          default: false
        }
      ]
    }))

    handleOnClose()
  }

  const updateNavigation = navigationInfo => {
    const updatedSubNav = {
      ...selectedSubNav,
      [formField?.title?.name]: navigationInfo?.[formField?.title?.name],
      [formField?.redirectUrl?.name]: navigationInfo?.[formField?.redirectUrl?.name],
      [formField?.doFollow?.name]: navigationInfo?.[formField?.doFollow?.name],
      [formField?.openInNewTab?.name]: navigationInfo?.[formField?.openInNewTab?.name]
    }
    const updatedSubNavList = list?.map(eachItem => (updatedSubNav?.key === eachItem?.key ? updatedSubNav : eachItem))

    setSelectedCategoryInfo(prevValue => ({
      ...prevValue,
      [NAVIGATION_BAR_TYPE.SUB.key]: [...updatedSubNavList]
    }))

    handleOnClose()
  }

  const removeNavigation = navigationInfo => {
    confirm({
      description: 'Are you sure you want to delete this item?',
      confirmationText: 'Yes, delete it!',
      confirmationButtonProps: { variant: 'contained', color: 'error' },
      cancellationText: 'No, keep it',
      cancellationButtonProps: { variant: 'outlined' },
    }).then(() => {
      const updatedSubNavList = list?.filter(eachItem => navigationInfo?.key !== eachItem?.key)

      setSelectedCategoryInfo(prevValue => ({
        ...prevValue,
        [NAVIGATION_BAR_TYPE.SUB.key]: [...updatedSubNavList]
      }))
    })
      .catch(() => { })

  }

  return {
    selectedSubNav,

    mode,
    setMode,

    handleOnEdit,
    handleOnClose,

    addNavigation,
    updateNavigation,
    removeNavigation
  }
}

export default useSubNav  
