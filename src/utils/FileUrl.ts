import {PUBLIC_FILE_URL} from '@/config/env'

const isLocalOrAbsolute = (slug: string) => slug.startsWith('/') || /^https?:\/\//.test(slug)

export const getFileUrl = (slug?: string, params?: string): string => {
  if (!slug) return ''
  if (isLocalOrAbsolute(slug)) return slug
  return `${PUBLIC_FILE_URL}/${slug}${params ? `?${params}` : ''}`
}
