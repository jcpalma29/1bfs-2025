import {EVENT_CODE} from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {FaqModel} from '../types/Faq'

const GetFaqByEventCode = async (): Promise<FaqModel[]> => {
  try {
    const res = await fetchPlus(`/faq/all/${EVENT_CODE}`)

    const data: FaqModel[] = await res.json()

    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

const GetGlobalFaq = async (): Promise<FaqModel[]> => {
  try {
    const res = await fetchPlus(`/faq/all`)

    const data: FaqModel[] = await res.json()

    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetFaqByEventCode, GetGlobalFaq}
