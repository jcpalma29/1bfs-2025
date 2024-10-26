import {EVENT_CODE} from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {News} from '../types/News'

const GetNewsList = async (page: number): Promise<GlobalSearchModel<News>> => {
  try {
    const res = await fetchPlus(`/post/list`, {
      method: 'POST',
      body: JSON.stringify({filters: {event: EVENT_CODE, postType: 'NEWS', isActive: true}, page}),
    })

    const data = (await res.json()) as GlobalSearchModel<News>
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject({
      total: 0,
      limit: 10,
      page,
      data: [],
    })
  }
}

const GetNewsByCode = async (code: string): Promise<News> => {
  try {
    const res = await fetchPlus(`/post/${code}`, {
      method: 'GET',
    })

    const data = (await res.json()) as News
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject({})
  }
}

export {GetNewsList, GetNewsByCode}
