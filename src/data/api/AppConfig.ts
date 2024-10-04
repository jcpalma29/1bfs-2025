import fetchPlus from '../middleware/FetchPlus'
import {ConfigModel} from '../types/ConfigModel'
import {ConfigData} from '../types/ConfigData'
import {Country} from '../types/Country'

const GetAppConfig = async (): Promise<ConfigData> => {
  try {
    const res = await fetchPlus(`/config-group/app`)
    const data: ConfigModel[] = await res.json()
    let _configData: ConfigData = {}
    const socialLinkData = data.filter((_config) => {
      if (_config.code === 'SOCIALLINKS') {
        return _config
      }
    })
    socialLinkData.forEach((obj) => (_configData = {..._configData, ...obj.data}))

    return Promise.resolve(_configData)
  } catch (error) {
    return Promise.reject({})
  }
}

const GetCountries = async (): Promise<Country[]> => {
  try {
    const res = await fetchPlus(`/auth/country`)
    const data: Country[] = await res.json()

    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetAppConfig, GetCountries}
