import axios from 'axios'

const allowedOrigins = ['http://localhost:5000']

const api = axios.create({
  baseURL: 'http://localhost:5000',
})

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL || api.defaults.baseURL)

  if (!allowedOrigins.includes(requestUrl.origin)) {
    throw new Error(`API request to an untrusted domain was blocked: ${requestUrl.origin}`)
  }

  return config
})

export default api
