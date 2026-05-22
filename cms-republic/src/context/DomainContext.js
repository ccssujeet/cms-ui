import { createContext, useContext, useEffect, useState } from 'react'
import { GET_DOMAIN } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

import { loadRuntimeConfig } from 'src/services/config/apiConfig'

const DomainContext = createContext([])

const DomainProvider = ({ children }) => {
  // ** Hooks
  const [domainList, setDomainList] = useState([
    {
      name: 'English',
      lang: 'E'
    }
  ])

  const getDomainList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setDomainList(response?.data)
      }
    }

    getApiCall(GET_DOMAIN('lang'), responseHandler)
  }

  useEffect(() => {
    const init = async () => {
      await loadRuntimeConfig()

      getDomainList()
    }

    init()
  }, [])

  return (
    <DomainContext.Provider value={domainList}>
      {children}
    </DomainContext.Provider>
  )
}

const useDomain = () => useContext(DomainContext)

export { DomainContext, DomainProvider, useDomain }

