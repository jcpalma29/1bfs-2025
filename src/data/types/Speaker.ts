import {Photo} from './Photo'

export interface Speaker {
  code?: string
  firstName: string
  lastName?: string
  name?: string
  designation?: string
  bio?: string
  email?: string
  order?: number
  tags?: string
  isFeatured?: boolean
  followers?: string
  photo?: Photo
  linkedin?: string
  facebook?: string
  twitter?: string
  youtube?: string
  instagram?: string
  tiktok?: string
}
