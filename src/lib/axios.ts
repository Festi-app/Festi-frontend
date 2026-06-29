import axios, { type AxiosError, type AxiosInstance } from 'axios'
import { API_BASE } from '../constants/endpoints'

function logResponseError(error: AxiosError) {
  console.error(
    `[API] ${error.config?.method?.toUpperCase()} ${error.config?.url} failed (${error.response?.status ?? 'no response'})`,
    error.response?.data ?? error.message
  )
  return Promise.reject(error)
}

function withAuthAndErrorLogging(client: AxiosInstance) {
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })
  client.interceptors.response.use((response) => response, logResponseError)
  return client
}

export const apiClient = withAuthAndErrorLogging(
  axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
  })
)

export const uploadClient = withAuthAndErrorLogging(axios.create({ baseURL: API_BASE }))
