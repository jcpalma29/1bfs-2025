import {EVENT_CODE} from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {PageModel} from '../types/Pages'

const GetAboutUs = async (): Promise<PageModel | null> => {
  try {
    const filters = {
      // event: EVENT_CODE,
      type: ['ABOUTUS'],
    }
    const res = await fetchPlus(`/page/list`, {
      method: 'POST',
      body: JSON.stringify({filters}),
    })
    const data = await res.json()
    return Promise.resolve(data?.ABOUTUS || null)
  } catch (error) {
    return Promise.reject(null)
  }
}

const GetPrivacy = async (): Promise<PageModel | null> => {
  try {
    const filters = {
      event: EVENT_CODE,
      type: ['PRIVPOL'],
    }
    const res = await fetchPlus(`/page/list`, {
      method: 'POST',
      body: JSON.stringify({filters}),
    })
    const data = await res.json()
    return Promise.resolve(data?.PRIVPOL || null)
  } catch (error) {
    return Promise.reject(null)
  }
}

const GetTNC = async (): Promise<PageModel | null> => {
  try {
    const filters = {
      event: EVENT_CODE,
      type: ['TANDC'],
    }
    const res = await fetchPlus(`/page/list`, {
      method: 'POST',
      body: JSON.stringify({filters}),
    })
    const data = await res.json()
    return Promise.resolve(data?.TANDC || null)
  } catch (error) {
    return Promise.reject(null)
  }
}

export {GetAboutUs, GetPrivacy, GetTNC}
