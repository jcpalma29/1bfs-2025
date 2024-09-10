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

// const setAuthorizationHeader = (config: AxiosRequestConfig, store: EnhancedStore<RootState>) => {
//   const {auth} = store.getState()

//   if (auth.token) {
//     config.headers.Authorization = `Bearer ${auth.token}`
//   }

// }

// const setLangHeader = (config: AxiosRequestConfig, store: EnhancedStore<RootState>) => {
//   const {lang} = store.getState()
//   if (lang && config.headers) {
//     const ln = lang.lang === 'ar' ? 'ar_AE' : 'en' ? 'en_US' : 'en_US'
//     config.headers['Accept-Language'] = ln
//   }
// }
