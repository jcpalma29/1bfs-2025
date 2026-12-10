import {ConfigData} from '../types/ConfigData'
import {StaticTextBlock} from './types'

export const STATIC_SOCIAL_LINKS: ConfigData = {
  FACEBOOK_LINK: 'https://www.facebook.com/1billionsummit',
  INSTAGRAM_LINK: 'https://www.instagram.com/1billionsummit',
  TWITTER_LINK: 'https://x.com/1billionsummit',
  TIKTOK_LINK: 'https://www.tiktok.com/@1billionsummit',
  LINKEDIN_LINK: 'https://www.linkedin.com/company/1-billion-followers-summit',
  YOUTUBE_LINK: 'https://www.youtube.com/@1billionsummit',
}

export const STATIC_EVENT_DAYS = ['2025-01-11', '2025-01-12', '2025-01-13']

export const STATIC_AGENDA_DATES = STATIC_EVENT_DAYS.map((day) =>
  new Date(`${day}T00:00:00+04:00`).toISOString()
)

const DRAFT_BLOCK_TYPES: Record<StaticTextBlock['type'], string> = {
  heading: 'unstyled',
  paragraph: 'unstyled',
  list: 'unordered-list-item',
}

export const toDraftRaw = (blocks: StaticTextBlock[]): string =>
  JSON.stringify({
    blocks: blocks.map((block, index) => ({
      key: `b${index}`,
      text: block.text,
      type: DRAFT_BLOCK_TYPES[block.type],
      depth: 0,
      inlineStyleRanges:
        block.type === 'heading' ? [{offset: 0, length: block.text.length, style: 'BOLD'}] : [],
      entityRanges: [],
      data: {},
    })),
    entityMap: {},
  })

export const paragraphsToDraftRaw = (paragraphs: string[]): string =>
  toDraftRaw(paragraphs.map((text) => ({text, type: 'paragraph'})))
