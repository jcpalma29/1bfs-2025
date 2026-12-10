import {Photo} from '../types/Photo'

export interface StaticNews {
  code: string
  name: string
  shortDescription: string
  paragraphs: string[]
  thumbnail: Photo
  publishedAt: string | null
  isActive: boolean
  isWeblink: boolean
  link: string
}

export interface StaticFaq {
  code: string
  name: string
  text: string
}

export interface StaticFaqGroup {
  name: string
  faqs: StaticFaq[]
}

export interface StaticTextBlock {
  text: string
  type: 'heading' | 'paragraph' | 'list'
}

export interface StaticSessionSpeaker {
  name: string
  role: string
  photo: string
}

export interface StaticSession {
  code: string
  title: string
  description: string
  format: string
  track: string
  language: string
  tags: string[]
  location: string
  day: number
  startTime: string | null
  endTime: string | null
  isWorkshop: boolean
  speakers: StaticSessionSpeaker[]
}
