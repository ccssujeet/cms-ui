import { useState, useEffect, useCallback } from "react"
import { GET_BLACKLIST } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"

const useBlacklist = () => {
  // ** States
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [blacklistData, setBlacklistData] = useState([])
  const [allBlacklistData, setAllBlacklistData] = useState([])

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5
  })
  const [totalPages, setTotalPages] = useState(0)
  const [totalData, setTotalData] = useState(0)

  // ** Methods
  const getBlacklist = useCallback((searchQuery = '') => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        if (response?.status && response?.data) {
          if (searchQuery) {
            // When searching, store all data and filter locally
            setAllBlacklistData(response.data.data || [])
            setBlacklistData(response.data.data || [])
          } else {
            // When not searching, use server-side pagination
            setBlacklistData(response.data.data || [])
          }
          setTotalPages(response.data.totalPages || 0)
          setTotalData(response.data.totalData || 0)
        } else {
          setAllBlacklistData([])
          setBlacklistData([])
          setTotalPages(0)
          setTotalData(0)
        }
      },
      onResponseFailed(error) {
        setLoading(false)
        setAllBlacklistData([])
        setBlacklistData([])
        setTotalPages(0)
        setTotalData(0)
      },
      onResponseError() {
        setLoading(false)
        setAllBlacklistData([])
        setBlacklistData([])
        setTotalPages(0)
        setTotalData(0)
      }
    }

    // When searching, fetch all data (page=0, pageSize=0 means no pagination)
    if (searchQuery) {
      getApiCall(GET_BLACKLIST(0, 0, searchQuery), responseHandler)
    } else {
      getApiCall(GET_BLACKLIST(paginationModel.page, paginationModel.pageSize, searchQuery), responseHandler)
    }
  }, [paginationModel, searchQuery])

  useEffect(() => {
    getBlacklist(searchQuery)
  }, [getBlacklist, searchQuery, paginationModel])

  // Filter data locally when search query changes
  useEffect(() => {
    if (searchQuery && allBlacklistData.length > 0) {
      const filteredData = allBlacklistData.filter(item => 
        (item.email && item.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.phone && item.phone.includes(searchQuery))
      )
      setBlacklistData(filteredData)
    }
  }, [searchQuery, allBlacklistData])

  // Method to manually refresh the blacklist data
  const refreshBlacklist = useCallback((searchQuery = '') => {
    setSearchQuery(searchQuery)
    getBlacklist(searchQuery)
  }, [getBlacklist])

  return {
    loading,
    blacklistData,
    paginationModel,
    setPaginationModel,
    totalPages,
    totalData,
    refreshBlacklist
  }
}

export default useBlacklist
