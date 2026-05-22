import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { GET_UPDATE_PAGE_DETAILS } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import queryString from 'query-string'
import HomePageManager from 'src/components/pageManager/homepage'
import CategoryPageManager from 'src/components/pageManager/categoryPage'

const usePageManagerDetailsPage = () => {
  const router = useRouter()
  const { pageId } = router?.query

  const pageType = queryString.parse(window.location.search)

  const [pageDetails, setPageDetails] = useState()
  const [loading, setLoading] = useState()

  const getPageDetails = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setPageDetails(response?.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    getApiCall(GET_UPDATE_PAGE_DETAILS(pageId), responseHandler)
  }

  const PageTemplate = () => {
    const PAGE_TEMPLATE = {
      PAGE: HomePageManager,
      CATEGORY: CategoryPageManager,
      'TV-APP': HomePageManager,
    }

    const Page = PAGE_TEMPLATE[pageType?.type]

    return <Page pageDetails={pageDetails} getPageDetails={getPageDetails} loading={loading} setLoading={setLoading} />
  }

  useEffect(() => {
    getPageDetails()
  }, [pageId])

  return {
    loading,

    PageTemplate
  }
}

export default usePageManagerDetailsPage
