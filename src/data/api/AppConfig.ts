import {ConfigData} from '../types/ConfigData'
import {Country} from '../types/Country'
import {STATIC_SOCIAL_LINKS} from '../static'

const GetAppConfig = async (): Promise<ConfigData> => STATIC_SOCIAL_LINKS

const GetCountries = async (): Promise<Country[]> => []

export {GetAppConfig, GetCountries}
