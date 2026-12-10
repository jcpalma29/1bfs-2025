const API_URL = process.env.NEXT_PUBLIC_API_URL
const PUBLIC_FILE_URL = process.env.NEXT_PUBLIC_FILE_URL || ''
const EVENT_CODE = process.env.NEXT_PUBLIC_EVENT_CODE
const ORGANIZATION_CODE = process.env.NEXT_PUBLIC_ORGANIZATION_CODE
const UTC_OFFSET = process.env.NEXT_PUBLIC_UTC_OFFSET || '+4'
const PUBLIC_STREAMING_URL = process.env.NEXT_PUBLIC_STREAMING_VIDEO
const AVATAR_WIDTH = process.env.NEXT_PUBLIC_AVATAR_WIDTH
  ? parseInt(process.env.NEXT_PUBLIC_AVATAR_WIDTH)
  : 250
const AVATAR_HEIGHT = process.env.NEXT_PUBLIC_AVATAR_HEIGHT
  ? parseInt(process.env.NEXT_PUBLIC_AVATAR_HEIGHT)
  : 250
const GTM_CODE = process.env.NEXT_PUBLIC_GTM || ''

const PUBLIC_STREAMING_MOBILE_URL = process.env.NEXT_PUBLIC_STREAMING_MOBILE_VIDEO
const PUBLIC_DESKTOP_THUMBNAIL = process.env.NEXT_PUBLIC_THUMBNAIL
const PUBLIC_MOBILE_THUMBNAIL = process.env.NEXT_PUBLIC_MOBILE_THUMBNAIL

// API is offline and site data is hard-coded; re-enable these checks when the API is back.
// if (!API_URL) {
//   throw new Error('Undefined NEXT_PUBLIC_API_URL')
// }
// if (!EVENT_CODE) {
//   throw new Error('Undefined NEXT_PUBLIC_EVENT_CODE')
// }
// if (!ORGANIZATION_CODE) {
//   throw new Error('Undefined NEXT_PUBLIC_ORGANIZATION_CODE')
// }
// if (!UTC_OFFSET) {
//   throw new Error('Undefined NEXT_PUBLIC_UTC_OFFSET')
// }

export {
  API_URL,
  PUBLIC_FILE_URL,
  EVENT_CODE,
  ORGANIZATION_CODE,
  PUBLIC_STREAMING_URL,
  AVATAR_HEIGHT,
  AVATAR_WIDTH,
  PUBLIC_STREAMING_MOBILE_URL,
  PUBLIC_DESKTOP_THUMBNAIL,
  PUBLIC_MOBILE_THUMBNAIL,
  GTM_CODE,
  UTC_OFFSET,
}
