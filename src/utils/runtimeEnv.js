let runtimeConfig = {}

export const loadRuntimeConfig = async () => {
  try {
    const response = await fetch('/api/env')

    if (!response.ok) {
      throw new Error('Failed to load env')
    }

    runtimeConfig = await response.json()
  } catch (err) {
    console.error('Runtime ENV load failed', err)
  }
}

export const getRuntimeEnv = key => {
  return runtimeConfig[key] || ''
}