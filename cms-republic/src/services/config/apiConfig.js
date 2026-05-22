import axios from 'axios'

let runtimeLoaded = false

// Instance banate waqt baseURL khali chhodenge, ye API se aayega
const instance = axios.create({
  headers: {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Headers':
      'Origin,Content-Type, Authorization, x-id, Content-Length, X-Requested-With'
  }
})

const auth_instance = axios.create()
const auth_instance_extraFeature = axios.create()

// Ye function run-time pe API se env variables mangwaega
export const loadRuntimeConfig = async () => {
  if (runtimeLoaded) return

  try {
    const res = await fetch('/api/env')
    const env = await res.json()

    const API_BASE = env.NEXT_PUBLIC_API_BASE_URL || ''
    const IMAGE_BASE = env.NEXT_PUBLIC_IMAGEURL || ''

    // Sabhi axios instance me URL set kar do
    axios.defaults.baseURL = API_BASE
    instance.defaults.baseURL = API_BASE
    auth_instance.defaults.baseURL = API_BASE
    auth_instance_extraFeature.defaults.baseURL = IMAGE_BASE

    runtimeLoaded = true
    console.log('Runtime ENV Loaded via /api/env', API_BASE)
  } catch (err) {
    console.error('Runtime ENV Load Failed', err)
  }
}

// Request se pehle check karo ki URL load hua ya nahi
instance.interceptors.request.use(
  async config => {
    if (!runtimeLoaded) await loadRuntimeConfig()
    return config
  },
  error => Promise.reject(error)
)

auth_instance.interceptors.request.use(
  async config => {
    if (!runtimeLoaded) await loadRuntimeConfig()
    
    const token = localStorage.getItem('accessToken')
    if (!config.headers) config.headers = {}
    if (token) config.headers.Authorization = `Bearer ${token}`
    
    return config
  },
  error => Promise.reject(error)
)

auth_instance_extraFeature.interceptors.request.use(
  async config => {
    if (!runtimeLoaded) await loadRuntimeConfig()

    const token = localStorage.getItem('accessToken')
    if (!config.headers) config.headers = {}
    if (token) config.headers.Authorization = `Bearer ${token}`
    
    return config
  },
  error => Promise.reject(error)
)

export {
  instance as axios,
  auth_instance as auth_axios,
  auth_instance_extraFeature as auth_axios_ef
}