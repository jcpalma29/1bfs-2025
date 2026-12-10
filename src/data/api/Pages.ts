import {PageModel} from '../types/Pages'
import {STATIC_PRIVACY_POLICY, STATIC_TERMS} from '../static/legal'
import {toDraftRaw} from '../static'

const GetAboutUs = async (): Promise<PageModel | null> => null

const GetPrivacy = async (): Promise<PageModel | null> => ({
  code: 'PRIVPOL',
  name: 'Privacy Policy',
  description: toDraftRaw(STATIC_PRIVACY_POLICY),
})

const GetTNC = async (): Promise<PageModel | null> => ({
  code: 'TANDC',
  name: 'Terms & Conditions',
  description: toDraftRaw(STATIC_TERMS),
})

export {GetAboutUs, GetPrivacy, GetTNC}
