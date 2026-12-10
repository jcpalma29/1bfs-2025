import {SpeakerGroup} from '../types/SpeakerGroup'
import {Speaker} from '../types/Speaker'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {STATIC_SPEAKERS} from '../static/speakers'
import {paragraphsToDraftRaw} from '../static'

const PAGE_LIMIT = 12

const toSpeaker = (speaker: Speaker): Speaker => ({
  ...speaker,
  bio: speaker.bio ? paragraphsToDraftRaw(speaker.bio.split(/\n\s*\n/)) : '',
})

const paginate = (page: number): GlobalSearchModel<Speaker> => {
  const start = (page - 1) * PAGE_LIMIT
  return {
    total: STATIC_SPEAKERS.length,
    limit: PAGE_LIMIT,
    page,
    data: STATIC_SPEAKERS.slice(start, start + PAGE_LIMIT).map(toSpeaker),
  }
}

const GetGroupedSpeakers = async (): Promise<SpeakerGroup[]> => [
  {name: 'Speakers', cmsSpeakers: STATIC_SPEAKERS.filter((s) => s.isFeatured).map(toSpeaker)},
]

const GetFeaturedSpeakers = async (): Promise<Speaker[]> =>
  STATIC_SPEAKERS.filter((s) => s.isFeatured).map(toSpeaker)

const GetSpeakerList = async (page: number): Promise<GlobalSearchModel<Speaker>> => paginate(page)

const GetSpeakerListNewPage = async (page: number): Promise<GlobalSearchModel<Speaker>> =>
  paginate(page)

export {GetGroupedSpeakers, GetFeaturedSpeakers, GetSpeakerList, GetSpeakerListNewPage}
