import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {News} from '../types/News'
import {STATIC_NEWS} from '../static/news'
import {StaticNews} from '../static/types'
import {paragraphsToDraftRaw} from '../static'

const PAGE_LIMIT = 10

const toNews = ({paragraphs, publishedAt, ...news}: StaticNews): News => ({
  ...news,
  description: paragraphsToDraftRaw(paragraphs),
  publishedAt: publishedAt as unknown as Date,
  updatedAt: publishedAt as unknown as Date,
})

const GetNewsList = async (page: number): Promise<GlobalSearchModel<News>> => {
  const start = (page - 1) * PAGE_LIMIT
  return {
    total: STATIC_NEWS.length,
    limit: PAGE_LIMIT,
    page,
    data: STATIC_NEWS.slice(start, start + PAGE_LIMIT).map(toNews),
  }
}

const GetNewsByCode = async (code: string): Promise<News> => {
  const news = STATIC_NEWS.find((item) => item.code === code)
  return news ? toNews(news) : Promise.reject({})
}

export {GetNewsList, GetNewsByCode}
