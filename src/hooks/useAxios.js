import { useEffect, useState } from 'react'
import { auth_axios } from 'src/services/config/apiConfig'

export const useAxios = axiosParams => {
  const [response, setResponse] = useState(undefined)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchData = async params => {
    try {
      const result = await auth_axios.request(params)
      setResponse(result.data)
    } catch (error) {
      setError(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData(axiosParams)
  }, []) // execute once only

  return { response, error, loading }
}
