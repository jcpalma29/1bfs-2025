// import {EnhancedStore} from '@reduxjs/toolkit'
import {AxiosRequestConfig, AxiosStatic} from 'axios'
import {API_URL} from '../../config/env'
// import {RootState} from '../redux/RootReducer'

export default function setupAxios(axios: AxiosStatic, 
    // store: EnhancedStore<RootState>
) {
  axios.interceptors.request.use(
    (config) => {
      const _exception = config.url?.split(':')[0]
      const isToken = _exception === 'https' ? false : true
      if (isToken) {
        setBaseUrl(config)
        // setAuthorizationHeader(config, store);
        // setLangHeader(config, store)
      }

      return config
    },
    (err) => Promise.reject(err)
  )
}

const setBaseUrl = (config: AxiosRequestConfig) => {
  config.baseURL = API_URL
}
