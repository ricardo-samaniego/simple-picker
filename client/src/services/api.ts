import axios from 'axios'
import { API_BASE_URL } from '../config/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
})

let onUnauthenticated: (() => void) | null = null
export function setOnUnauthenticated(handler: () => void) {
  onUnauthenticated = handler
}

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && onUnauthenticated) {
      onUnauthenticated()
    }
    return Promise.reject(err)
  }
)

export default api
