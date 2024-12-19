import {EVENT_CODE} from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {SpeakerGroup} from '../types/SpeakerGroup'
import {Speaker} from '../types/Speaker'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'

const GetGroupedSpeakers = async (): Promise<SpeakerGroup[]> => {
  try {
    const res = await fetchPlus(`/speaker-group/event/${EVENT_CODE}`, {
      method: 'POST',
      body: JSON.stringify({filters: {isFeatured: true}}),
    })
    const data: SpeakerGroup[] = await res.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetGroupedSpeakers}

const GetFeaturedSpeakers = async (): Promise<Speaker[]> => {
  try {
    const res = await fetchPlus(`/speaker/event/${EVENT_CODE}`, {
      method: 'POST',
      body: JSON.stringify({filters: {isFeatured: true}}),
    })

    const data = await res.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetFeaturedSpeakers}

const GetSpeakerList = async (page: number): Promise<GlobalSearchModel<Speaker>> => {
  try {
    const res = await fetchPlus(`/speaker/list`, {
      method: 'POST',
      body: JSON.stringify({
        filters: {event: EVENT_CODE},
        page,
        limit: 12,
        sortField: 'order',
        sortOrder: 'DESC',
      }),
    })

    const data = (await res.json()) as GlobalSearchModel<Speaker>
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
export {GetSpeakerList}

const GetSpeakerListNewPage = async (page: number): Promise<GlobalSearchModel<Speaker>> => {
  try {
    const res = await fetchPlus(`/speaker/list`, {
      method: 'POST',
      body: JSON.stringify({
        filters: {event: EVENT_CODE},
        page,
        limit: 12,
        sortField: 'order',
        sortOrder: 'DESC',
      }),
    })

    const data = (await res.json()) as GlobalSearchModel<Speaker>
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
export {GetSpeakerListNewPage}
