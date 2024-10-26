import {Photo} from './Photo'

export interface News {
  code: string
  name: string
  description: string
  isActive?: boolean
  isPinned?: boolean
  thumbnail?: Photo
  updatedAt: Date
  publishedAt: Date
  slug?: string
  syncedAt?: string
  buttonName?: string
  shortDescription?: string
  isWeblink: boolean
  link: string
}
