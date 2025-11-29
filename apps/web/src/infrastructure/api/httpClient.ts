import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL ?? 'https://mock.api'

export const httpClient = axios.create({
  baseURL,
  timeout: 8000,
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(
      error.response?.data?.message ?? error.message ?? 'Unexpected error',
    )
  },
)

