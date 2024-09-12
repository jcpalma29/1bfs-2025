const API_URL = process.env.NEXT_PUBLIC_API_URL
const PUBLIC_FILE_URL = process.env.NEXT_PUBLIC_FILE_URL || ''
const EVENT_CODE = process.env.NEXT_PUBLIC_EVENT_CODE
const ORGANIZATION_CODE= process.env.NEXT_PUBLIC_ORGANIZATION_CODE

if (!API_URL) {
  throw new Error('Undefined NEXT_PUBLIC_API_URL')
}
if (!EVENT_CODE) {
  throw new Error('Undefined NEXT_PUBLIC_EVENT_CODE')
}
if (!ORGANIZATION_CODE) {
  throw new Error('Undefined NEXT_PUBLIC_ORGANIZATION_CODE')
}

export {API_URL, PUBLIC_FILE_URL, EVENT_CODE, ORGANIZATION_CODE}
