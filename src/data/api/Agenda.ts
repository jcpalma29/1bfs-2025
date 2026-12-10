import {AgendaModel} from '../types/Agenda'
import {Topic, TopicTypeModel} from '../types/Topic'
import {RetailSpeaker} from '../types/RetailSpeaker'
import {TopicLocationModel} from '../types/Location'
import {STATIC_AGENDA_DATES, STATIC_EVENT_DAYS} from '../static'
import {STATIC_SESSIONS} from '../static/agenda'
import {STATIC_SPEAKERS} from '../static/speakers'
import {StaticSession} from '../static/types'

const DUBAI_OFFSET = '+04:00'

const TRACKS: Record<string, TopicTypeModel> = {
  Content: {code: 'CTRACK', name: 'Content'},
  Economy: {code: 'ETRACK', name: 'Economy'},
  'Ai & Tech': {code: 'TTRACK', name: 'AI & Tech'},
}

const DEFAULT_TRACK: TopicTypeModel = {code: 'DEFAULT', name: 'General'}

const toDateTime = (day: number, time: string | null) =>
  `${STATIC_EVENT_DAYS[day]}T${time ?? '00:00'}:00${DUBAI_OFFSET}`

const findDesignation = (name: string, fallback: string) =>
  STATIC_SPEAKERS.find((speaker) => speaker.name?.toLowerCase() === name.toLowerCase())
    ?.designation || fallback

const toTopic = (session: StaticSession): Topic => ({
  code: session.code,
  title: session.title,
  description: session.description,
  startedAt: toDateTime(session.day, session.startTime),
  endedAt: toDateTime(session.day, session.endTime ?? session.startTime),
  topicType: TRACKS[session.track] ?? DEFAULT_TRACK,
  slug: session.format.toUpperCase(),
  tags: [session.language, ...session.tags].filter(Boolean).join(','),
  ...(session.location && {
    location: {code: session.location, name: session.location, type: 'VENUE', isFeatured: false},
  }),
  cmsSpeakers: session.speakers.map(
    (speaker) =>
      ({
        code: `${session.code}-${speaker.name}`,
        name: speaker.name,
        firstName: speaker.name,
        designation: findDesignation(speaker.name, speaker.role),
        ...(speaker.photo && {photo: {slug: speaker.photo}}),
        isFeatured: false,
      }) as RetailSpeaker
  ),
  isFeatured: false,
  presentationFiles: [],
})

const matchesSearch = (session: StaticSession, search?: string | null) => {
  if (!search) return true
  const term = search.toLowerCase()
  return [session.title, session.description, ...session.speakers.map((s) => s.name)].some(
    (value) => value.toLowerCase().includes(term)
  )
}

const asList = (value?: string | string[] | null) =>
  !value ? [] : Array.isArray(value) ? value : value.split(',')

const GetAgendaByDay = async (filter: any): Promise<AgendaModel[]> => {
  const {date, topicType, location, search} = filter?.filters ?? {}
  const day = STATIC_EVENT_DAYS.indexOf(date)
  if (day === -1) return []

  const types = asList(topicType)
  const locations = asList(location)
  const topics = STATIC_SESSIONS.filter(
    (session) =>
      session.day === day &&
      (!types.length || types.includes((TRACKS[session.track] ?? DEFAULT_TRACK).code)) &&
      (!locations.length || locations.includes(session.location)) &&
      matchesSearch(session, search)
  ).map(toTopic)

  if (!topics.length) return []

  return [
    {
      code: `AGENDA-${STATIC_EVENT_DAYS[day]}`,
      name: '1B Agenda',
      startedAt: toDateTime(day, null),
      endedAt: toDateTime(day, '23:59'),
      topics,
      productCategories: [],
      isFeatured: false,
      url: '',
      slug: STATIC_EVENT_DAYS[day],
    },
  ]
}

const GetAgendaDateRange = async (): Promise<string[]> => STATIC_AGENDA_DATES

const GetAgendaList = async (): Promise<AgendaModel[]> =>
  (await Promise.all(STATIC_EVENT_DAYS.map((date) => GetAgendaByDay({filters: {date}})))).flat()

const GetPlatformList = async (): Promise<AgendaModel[]> => []

const GetTopicTypes = async (): Promise<TopicTypeModel[]> => Object.values(TRACKS)

const GetTopicLocations: (isParent?: boolean) => Promise<TopicLocationModel[]> = async () =>
  Array.from(new Set(STATIC_SESSIONS.map((session) => session.location).filter(Boolean))).map(
    (name) => ({code: name, name})
  )

export {
  GetAgendaByDay,
  GetAgendaDateRange,
  GetAgendaList,
  GetPlatformList,
  GetTopicTypes,
  GetTopicLocations,
}
