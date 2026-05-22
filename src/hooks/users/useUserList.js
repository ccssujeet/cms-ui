import { useEffect, useState } from 'react'
import { useAxios } from '../useAxios'
import { GET_USERS } from 'src/services/http/EndPoints'

export const USER_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
}

const useUserList = (accountType = null, selectedField = null) => {
  const [userListResponse, setUserListResponse] = useState()
  const [userListError, setUserListError] = useState()
  const [userListLoading, setUserListLoading] = useState()

  const { response, error, loading } = useAxios({
    url: GET_USERS(USER_STATUS.ACTIVE, null, accountType, null, null, null, null, selectedField),
  })

  useEffect(() => {
    if (response) {
      setUserListResponse(response.data)
    } else if (error) {
      setUserListError(error)
    }
    setUserListLoading(loading)
  }, [response, error, loading])

  return { userListResponse, userListError, userListLoading }
}

export default useUserList
