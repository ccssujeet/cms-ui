const axios = require('axios')

const API_URL = 'http://localhost:3001/api/daily-feed/channels?page=1&pageSize=10'

async function fetchChannels() {
  try {
    console.log('Fetching channels from:', API_URL)
    const response = await axios.get(API_URL)
    console.log('Status:', response.status)
    console.log('Response data:', JSON.stringify(response.data, null, 2))
  } catch (error) {
    console.error('Error:', error.message)
    if (error.response) {
      console.error('Status:', error.response.status)
      console.error('Data:', error.response.data)
    }
  }
}

fetchChannels()
