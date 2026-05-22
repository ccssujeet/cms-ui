import { useState } from 'react'
import { v4 as uuid } from 'uuid'
import { SAVE_MODE } from 'src/utils/Constants'
import { formField } from './constants'
import { swap } from 'react-grid-dnd'
import { putApiCall } from 'src/services/http/HttpClient'
import { UPDATE_HOMEPAGE } from 'src/services/http/EndPoints'

const useTopNavigationBar = props => {
  // ** Props
  const {
    setHomePageLoading,

    topNavBarList,
    setTopNavBarList,

    pageDetails,
    getPageDetails,

    handleClose = () => {}
  } = props

  // ** States
  const [mode, setMode] = useState()
  const [open, setOpen] = useState()
  const [loading, setLoading] = useState()
  const [topNavigationList, setTopNavigationList] = useState([...(topNavBarList ?? [])])
  const [selectedTopNav, setSelectedTopNav] = useState()

  // ** Methods
  const handleOnEdit = navigationInfo => {
    setSelectedTopNav(navigationInfo)
    setMode(SAVE_MODE.UPDATE)
    setOpen(true)
  }

  const handleOnClose = () => {
    setSelectedTopNav()
    setOpen(false)
    setMode()
    if (setHomePageLoading) {
      setHomePageLoading(false)
    }
    setLoading(false)
    handleClose()
  }

  const addNavigation = navigationInfo => {
    if (setHomePageLoading) {
      setHomePageLoading(true)
    }
    setLoading(true)

    const updatedTopNavList = [
      ...topNavigationList,
      {
        key: uuid(),
        title: navigationInfo?.[formField.title.name],
        url: navigationInfo?.[formField.redirectUrl.name],
        open_in_new_tab: navigationInfo?.[formField.openInNewTab.name],
        do_follow: navigationInfo?.[formField.doFollow.name],
        default: false
      }
    ]

    setTopNavigationList(updatedTopNavList)
    performUpdateTopNavigation(generateRequestBody(updatedTopNavList))
  }

  const updateNavigation = navigationInfo => {
    if (setHomePageLoading) {
      setHomePageLoading(true)
    }
    setLoading(true)

    const updatedTopNav = {
      ...selectedTopNav,
      key: uuid(),
      [formField?.title?.name]: navigationInfo?.[formField?.title?.name],
      [formField?.redirectUrl?.name]: navigationInfo?.[formField?.redirectUrl?.name],
      [formField?.doFollow?.name]: navigationInfo?.[formField?.doFollow?.name],
      [formField?.openInNewTab?.name]: navigationInfo?.[formField?.openInNewTab?.name]
    }

    const updatedTopNavList = topNavigationList?.map(eachItem =>
      selectedTopNav?.key === eachItem?.key ? updatedTopNav : eachItem
    )

    setTopNavigationList(updatedTopNavList)
    performUpdateTopNavigation(generateRequestBody(updatedTopNavList), false)
  }

  const removeNavigation = navigationInfo => {
    if (setHomePageLoading) {
      setHomePageLoading(true)
    }
    setLoading(true)

    const updatedTopNavList = topNavigationList?.filter(eachItem => navigationInfo?.key !== eachItem?.key)

    setTopNavigationList(updatedTopNavList)
    performUpdateTopNavigation(generateRequestBody(updatedTopNavList), false)
  }

  const dragAndDropHandler = (_, sourceIndex, targetIndex) => {
    if ((sourceIndex && targetIndex) !== undefined) {
      if (setHomePageLoading) {
        setHomePageLoading(true)
      }
      setLoading(true)

      const result = swap(topNavigationList, sourceIndex, targetIndex)

      setTopNavigationList(result)
      performUpdateTopNavigation(generateRequestBody(result), false)
    }
  }

  const generateRequestBody = topNavBarList => {
    const filteredTopNavBarList = topNavBarList.map(eachItem => {
      delete eachItem['key']

      return eachItem
    })

    return {
      topNavigation: filteredTopNavBarList
    }
  }

  // API CALL
  const performUpdateTopNavigation = (requestBody, refreshPage = true) => {
    const responseHandler = {
      onResponseSuccess(response) {
        setTopNavBarList(response?.data?.topNavigation)
        if (refreshPage) {
          getPageDetails()
        }
        handleOnClose()
      },
      onResponseFailed(_) {
        setTopNavigationList(pageDetails?.topNavigation)
        handleOnClose()
      },
      onResponseError() {
        setTopNavigationList(pageDetails?.topNavigation)
        handleOnClose()
      }
    }

    putApiCall(UPDATE_HOMEPAGE(pageDetails?._id), requestBody, responseHandler)
  }

  return {
    loading,

    topNavigationList,

    selectedTopNav,

    open,
    setOpen,

    mode,

    handleOnEdit,
    handleOnClose,

    addNavigation,
    updateNavigation,
    removeNavigation,
    dragAndDropHandler
  }
}

export default useTopNavigationBar
