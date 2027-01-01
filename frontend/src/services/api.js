import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

export function getApiError(error, fallback = 'Something went wrong.') {
  if (error.code === 'ECONNABORTED') return 'The request timed out.'
  if (!error.response) return 'The API is unavailable. Start the Spring Boot backend.'
  return error.response.data?.message || error.response.data?.error || fallback
}

export default api
