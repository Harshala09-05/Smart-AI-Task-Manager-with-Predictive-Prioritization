import axios from 'axios'

const base =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:5000'

export const api = axios.create({
  baseURL: base,
  timeout: 20_000,
  headers: { 'Content-Type': 'application/json' },
})

let authGetToken = () => null
let authOnUnauthorized = () => {}

/** Called from AuthProvider so requests include the latest JWT. */
export function configureApiAuth({ getToken, onUnauthorized }) {
  authGetToken = typeof getToken === 'function' ? getToken : () => null
  authOnUnauthorized =
    typeof onUnauthorized === 'function' ? onUnauthorized : () => {}
}

api.interceptors.request.use((config) => {
  const t = authGetToken()
  if (t) {
    config.headers.Authorization = `Bearer ${t}`
  } else {
    delete config.headers.Authorization
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const url = String(error.config?.url ?? '')
      const isAuthGuest =
        url.includes('/auth/login') ||
        url.includes('/auth/register') ||
        url.includes('/auth/me')
      if (!isAuthGuest) {
        authOnUnauthorized()
      }
    }
    return Promise.reject(error)
  },
)

export function getErrorMessage(error) {
  if (!axios.isAxiosError(error)) {
    return error?.message || 'Something went wrong'
  }
  const data = error.response?.data
  if (data && Array.isArray(data.errors)) {
    return data.errors.join(' ')
  }
  if (data && typeof data.message === 'string') {
    return data.message
  }
  if (error.response?.status === 404) {
    return 'Not found'
  }
  if (error.code === 'ECONNABORTED') {
    return 'Request timed out. Check that the API is running.'
  }
  if (!error.response) {
    return 'Cannot reach the server. Is the backend running and CORS enabled?'
  }
  return error.message || 'Request failed'
}
