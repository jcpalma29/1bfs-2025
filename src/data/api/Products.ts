import {ProductModel} from '../types/Product'
import {FilterModel} from '@/components/models/FilterModel'
import {ProductCategoryModel} from '@/components/models/ProductCategoryModel'
import {ProductModel as CategoryProductModel} from '@/components/models/ProductModel'
import {
  CUSTOM_FIELD_HOST_CODE,
  CUSTOM_FIELD_TIMINGS_CODE,
  WORKSHOP_REF_CODES,
} from '../types/Constant'
import {STATIC_EVENT_DAYS} from '../static'
import {STATIC_SESSIONS} from '../static/agenda'
import {StaticSession} from '../static/types'

const DUBAI_OFFSET = '+04:00'
const UPDATED_AT = '2025-01-01T00:00:00+04:00'

const TRACK_BACKGROUNDS: Record<string, string> = {
  Content: 'CONTENT',
  Economy: 'ECONOMY',
  'Ai & Tech': 'TECHNOLOGY',
}

const toDateTime = (day: number, time: string | null) =>
  `${STATIC_EVENT_DAYS[day]}T${time ?? '00:00'}:00${DUBAI_OFFSET}`

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${suffix}`
}

const formatTimings = ({startTime, endTime}: StaticSession) =>
  startTime && endTime ? `${formatTime(startTime)} - ${formatTime(endTime)}` : 'Time TBA'

const WORKSHOPS = STATIC_SESSIONS.filter((session) => session.isWorkshop)

const toProduct = (session: StaticSession, order: number): CategoryProductModel => {
  const host = session.speakers[0]
  return {
    code: session.code,
    name: session.title,
    price: 0,
    description: session.description,
    startedAt: toDateTime(session.day, session.startTime),
    endedAt: toDateTime(session.day, session.endTime ?? session.startTime),
    isSeated: false,
    customFieldValues: [
      {
        customFieldCode: CUSTOM_FIELD_HOST_CODE,
        customFieldName: 'Host',
        value: session.speakers.map((speaker) => speaker.name).join(' & '),
      },
      {
        customFieldCode: CUSTOM_FIELD_TIMINGS_CODE,
        customFieldName: 'Timings',
        value: formatTimings(session),
      },
    ],
    isConsumable: false,
    refCodes: `${WORKSHOP_REF_CODES},BG.${TRACK_BACKGROUNDS[session.track] ?? 'DEFAULT'}`,
    isConvertable: false,
    isTimeslot: false,
    isAddon: false,
    emsFile: {
      code: session.code,
      name: host?.name ?? session.title,
      size: 0,
      type: 'image/webp',
      slug: host?.photo ?? '',
    },
    type: 'e-ticket',
    isPod: false,
    isPodc: false,
    updatedAt: UPDATED_AT,
    order,
  }
}

const WORKSHOP_CATEGORY: ProductCategoryModel = {
  code: 'WORKSHOPS',
  name: 'WORKSHOPS',
  startedAt: toDateTime(0, null),
  endedAt: toDateTime(STATIC_EVENT_DAYS.length - 1, '23:59'),
  updatedAt: UPDATED_AT,
  refCodes: WORKSHOP_REF_CODES,
  products: WORKSHOPS.map(toProduct),
  order: 0,
}

const includesRefCode = (refCodes: unknown, code: string) =>
  (Array.isArray(refCodes) ? refCodes : String(refCodes ?? '').split(',')).includes(code)

const GetProductsGroupByCategory = async ({
  filters,
}: FilterModel): Promise<ProductCategoryModel[]> => {
  if (!includesRefCode(filters?.refCodes, WORKSHOP_REF_CODES) || filters?.excludeFree) return []

  const day = filters?.day ? String(filters.day) : null
  const products = WORKSHOP_CATEGORY.products.filter(
    (product) => !day || product.startedAt.startsWith(day)
  )

  return [{...WORKSHOP_CATEGORY, products}]
}

const GetProductsByCodes: (codes: string[]) => Promise<ProductModel[]> = async () => []

export {GetProductsGroupByCategory, GetProductsByCodes}
