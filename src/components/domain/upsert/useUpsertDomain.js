import React, { useEffect, useState } from 'react'
import DomainTab from '../tab/domain'
import PageTab from '../tab/page'
import PublishTab from '../tab/publish'
import { DOMAINE_CREATION_STEP, SAVE_MODE } from '../utils/Constants'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { useRouter } from 'next/router'
import { GET_DOMAIN } from 'src/services/http/EndPoints'
import CategoryTab from '../tab/category'
import UserTab from '../tab/user'
import StoryGeneration from '../tab/storyGenerator'

export const DomainTranslate = {
  domain: {
    title: 'Domain Management',
    steps: {
      domain: {
        title: 'Create Domain'
      },
      page: {
        title: 'Add Pages'
      },
      category: {
        title: 'Add Category'
      },
      user: {
        title: 'Add User'
      },
      publish: {
        title: 'Publish'
      },
      storyGeneration: {
        title: 'Generate Stories'
      }
    },
    action: {
      previous: 'Previous',
      next: 'Next',
      skip: 'Skip',
      submit: 'Submit',
      publish: 'Publish'
    },
    upsert: {
      section: {
        domain: 'Domain Info',
        page: 'Add Pages',
        category: 'Add Category',
        user: 'Add User',
        publish: 'Publish',
      },
      other: {
        pageModel: {}
      }
    }
  }
}

const useUpsertDomain = () => {
  const [page, setPage] = useState(DOMAINE_CREATION_STEP.FIRST)
  const domainTranslate = DomainTranslate

  const [domainFormDetails, setDomainFormDetails] = useState('')
  const [pages, setPages] = useState([])
  const [categories, setCategories] = useState([])
  const [userDetails, setUserDetails] = useState('')

  // Variables
  const router = useRouter()
  const domainId = router?.query?.id

  const getSaveMode = () => {
    return domainId ? SAVE_MODE.UPDATE : SAVE_MODE.CREATE
  }

  const TAB = () => {
    const WRITING_STORY_PAGE = [DomainTab, PageTab, CategoryTab, UserTab, PublishTab, StoryGeneration]

    const TAB = WRITING_STORY_PAGE[page]

    return (
      <TAB
        domainTranslate={domainTranslate}
        domainFormDetails={domainFormDetails}
        setDomainFormDetails={setDomainFormDetails}
        pages={pages}
        setPages={setPages}
        categories={categories}
        setCategories={setCategories}
        userDetails={userDetails}
        setUserDetails={setUserDetails}
        createOrUpdateDomain={createOrUpdateDomain}
        page={page}
        setPage={setPage}
        saveMode={getSaveMode()}
      />
    )
  }

  const createOrUpdateDomain = ({
    endpoint,
    requestBody,
    customResponseHandler,
    setLoading,
    customSaveMode,
    customRedirectPath
  }) => {
    const saveMode = customSaveMode ?? SAVE_MODE.CREATE
    if (setLoading) {
      setLoading(true)
    }
    if (saveMode === SAVE_MODE.CREATE) {
      postApiCall(endpoint, requestBody, customResponseHandler)
    } else if (saveMode === SAVE_MODE.UPDATE) {
      putApiCall(endpoint, requestBody, customResponseHandler)
    }
  }

  // GET API CALL
  const getDomainDetails = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setDomainFormDetails(response?.data)
      }
    }
    getApiCall(GET_DOMAIN(domainId), responseHandler)
  }

  useEffect(() => {
    if (domainId) {
      getDomainDetails()
    }
  }, [domainId])

  return {
    domainTranslate,
    page,
    setPage,
    TAB
  }
}

export default useUpsertDomain
