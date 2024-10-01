import { AxiosRequestConfig, AxiosStatic } from 'axios'
import { API_URL } from '../../config/env'
import { store } from '../redux/Store'

export default function setupAxios(axios: AxiosStatic) {
  axios.interceptors.request.use(
    (config) => {
      const state = store.getState()
      const token = state.auth?.auth?.token 

      const _exception = config.url?.split(':')[0]
      const isTokenRequired = _exception === 'https' ? false : true

      if (isTokenRequired && token) {
        config.headers.Authorization = `Bearer ${token}`
      }

      setBaseUrl(config)
      return config
    },
    (err) => Promise.reject(err)
  )
}

const setBaseUrl = (config: AxiosRequestConfig) => {
  config.baseURL = API_URL
}
