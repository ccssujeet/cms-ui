import React, { useState } from 'react'

import { MODULE } from 'src/translations/constants'
import { DOMAINE_CREATION_STEP, SAVE_MODE } from '../../utils/Constants'

import { v4 as uuid } from 'uuid'

import { UPSERT_DOMAIN } from 'src/services/http/EndPoints'

const usePageTab = (props) => {
  // ** Props
  const { domainTranslate, pages, setPages, setPage, domainFormDetails, setDomainFormDetails, createOrUpdateDomain } = props

  // ** States
  const [loading, setLoading] = useState(false)

  // const [pages, setPages] = useState(domainFormDetails?.pages || [])
  const [openModal, setOpenModal] = useState(false)
  const [pageToEdit, setPageToEdit] = useState(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const actionsTranslation = domainTranslate?.[MODULE.domain]?.action
  const sectionTranslation = domainTranslate?.[MODULE.domain]?.upsert?.section

  const handleAddPage = () => {
    setOpenModal(true)
    setIsEditMode(false)
  }

  const handleEditPage = page => {
    setPageToEdit(page)

    setOpenModal(true)
    setIsEditMode(true)
  }

  const handleDeletePage = id => {
    const updatedPages = pages.filter(page => page.id !== id)
    setPages(updatedPages)
  }

  const handleSavePage = data => {
    if (isEditMode) {
      const updatedPages = pages.map(page => (page.id === pageToEdit.id ? { ...page, ...data } : page))

      setPages(updatedPages)
      setIsEditMode(false)
    } else {
      let pagesValue = [...pages, { id: uuid(), ...data }]
      setPages(pagesValue)

    }
    setPageToEdit(null)
    setOpenModal(false)
  }

  const handleClose = () => {
    setOpenModal(false)
    setPageToEdit(null)
  }

  const nextPage = () => {
    createOrupdatePagesDetailsAndContinue(pages)
  }

  const createOrupdatePagesDetailsAndContinue = async formData => {

    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (response.status) {
          setPages([])
          setDomainFormDetails(prevState => {
            return { ...prevState, pages: [] }
          })
          setPage(DOMAINE_CREATION_STEP.THRID)
        }
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    const requestBody = { pages: formData, domainId: domainFormDetails?._id }
    createOrUpdateDomain({
      endpoint: UPSERT_DOMAIN('step2'),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading,
      customSaveMode: SAVE_MODE.CREATE
    })
  }

  return {
    setPage,
    domainFormDetails,
    setDomainFormDetails,
    createOrUpdateDomain,
    loading,
    pages,
    setPages,
    openModal,
    setOpenModal,
    pageToEdit,
    setPageToEdit,

    isEditMode,
    setIsEditMode,

    actionsTranslation,
    sectionTranslation,
    handleAddPage,
    handleEditPage,
    handleDeletePage,
    handleSavePage,
    handleClose,
    nextPage
  }
}

export default usePageTab
