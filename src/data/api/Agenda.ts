import { EVENT_CODE } from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {AgendaModel} from '../types/Agenda'

const GetAgendaByDay = async (filter: any): Promise<AgendaModel[]> => {
  try {
    const res = await fetchPlus(`/eva/agenda/day`, {
      method: 'POST',
      body: JSON.stringify(filter),
    })
    const data = await res.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetAgendaByDay}

const GetAgendaDateRange = async (): Promise<string[]> => {
  try {
    const res = await fetchPlus(`/eva/agenda/date-range`, {
      method: 'POST',
      body: JSON.stringify({ eventCode: EVENT_CODE }),
    })
    const data = await res.json()
    return Promise.resolve(data as string[]) 
  } catch (error) {
    return Promise.resolve([])
  }
}

export {GetAgendaDateRange}

const GetAgendaList = async (): Promise<AgendaModel[]> => {
  try {
    const res = await fetchPlus(`/eva/agenda/event/${EVENT_CODE}`, {
      method: 'GET',
    }) 
    const data = await res.json() as AgendaModel[]
    return Promise.resolve(data) 
  } catch (error) {
    return Promise.reject({})
  }
}

export {GetAgendaList}

const GetPlatformList = async (): Promise<AgendaModel[]> => {
  try {
    const res = await fetchPlus(`/eva/agenda/event/${EVENT_CODE}`, {
      method: 'POST',
      body: JSON.stringify({ tag: '1B:PLATFORM' }),
    }) 
    const data = await res.json() as AgendaModel[]
    return Promise.resolve(data) 
  } catch (error) {
    return Promise.reject({})
  }
}

export {GetPlatformList}

const GetTopicTypes = async (): Promise<[]> => {
  try {
    const res = await fetchPlus(`/eva/topic/type`, {
      method: 'GET',
    })
    const data = await res.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetTopicTypes}

const GetTopicLocations = async (isParent?: boolean): Promise<[]> => {
  try {
    const res = await fetchPlus(`/eva/topic/locations-by-event`, {
      method: 'POST',
      body: JSON.stringify({eventCode: EVENT_CODE, isParent}),

    })
    const data = await res.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetTopicLocations}
