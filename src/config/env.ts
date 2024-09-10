const API_URL = process.env.NEXT_PUBLIC_API_URL
const PUBLIC_FILE_URL = process.env.NEXT_PUBLIC_FILE_URL || ''

if (!API_URL) {
  throw new Error('Undefined NEXT_PUBLIC_API_URL')
}

export {API_URL,  PUBLIC_FILE_URL, }
