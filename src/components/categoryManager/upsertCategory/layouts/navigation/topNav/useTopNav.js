import { useState } from 'react'
import { v4 as uuid } from 'uuid'
import { NAVIGATION_BAR_TYPE, formField } from '../upsertModal/constants'
import { SAVE_MODE } from 'src/utils/Constants'

const useTopNav = props => {
  // ** Props
  const { list, setSelectedCategoryInfo } = props

  // ** States
  const [mode, setMode] = useState()
  const [selectedTopNav, setSelectedTopNav] = useState()

  // ** Methods
  const handleOnEdit = navigationInfo => {
    setSelectedTopNav(navigationInfo)
    setMode(SAVE_MODE.UPDATE)
  }

  const handleOnClose = () => {
    setMode()
  }

  const addNavigation = navigationInfo => {
    setSelectedCategoryInfo(prevValue => ({
      ...prevValue,
      [NAVIGATION_BAR_TYPE.TOP.key]: [
        ...prevValue?.[NAVIGATION_BAR_TYPE.TOP.key],
        {
          key: uuid(),
          title: navigationInfo?.[formField.title.name],
          url: navigationInfo?.[formField.redirectUrl.name],
          default: false
        }
      ]
    }))
  }

  const updateNavigation = navigationInfo => {
    const updatedTopNav = {
      ...selectedTopNav,
      [formField?.title?.name]: navigationInfo?.[formField?.title?.name],
      [formField?.redirectUrl?.name]: navigationInfo?.[formField?.redirectUrl?.name],
      [formField?.doFollow?.name]: navigationInfo?.[formField?.doFollow?.name],
      [formField?.openInNewTab?.name]: navigationInfo?.[formField?.openInNewTab?.name]
    }
    const updatedTopNavList = list?.map(eachItem => (updatedTopNav?.key === eachItem?.key ? updatedTopNav : eachItem))

    setSelectedCategoryInfo(prevValue => ({
      ...prevValue,
      [NAVIGATION_BAR_TYPE.TOP.key]: [...updatedTopNavList]
    }))
  }

  const removeNavigation = navigationInfo => {
    const updatedTopNavList = list?.filter(eachItem => navigationInfo?.key !== eachItem?.key)

    setSelectedCategoryInfo(prevValue => ({
      ...prevValue,
      [NAVIGATION_BAR_TYPE.TOP.key]: [...updatedTopNavList]
    }))
  }

  return {
    selectedTopNav,

    mode,
    setMode,

    handleOnEdit,
    handleOnClose,

    addNavigation,
    updateNavigation,
    removeNavigation
  }
}

export default useTopNav
