import {FaqModel} from '../types/Faq'
import {STATIC_FAQ_GROUPS} from '../static/faqs'
import {paragraphsToDraftRaw} from '../static'

export const FAQ_AWARDS_TAG = '1B.AWARDS'

const [GENERAL_FAQS, AWARD_FAQS] = STATIC_FAQ_GROUPS

const toFaqModels = (faqs: typeof GENERAL_FAQS.faqs, tags?: string): FaqModel[] =>
  faqs.map((faq) => ({
    code: faq.code,
    name: faq.name,
    description: paragraphsToDraftRaw(faq.text.split(/\n\s*\n/)),
    updatedAt: '2026-07-20T00:00:00Z',
    ...(tags ? {tags} : {}),
  }))

const GetFaqByEventCode = async (): Promise<FaqModel[]> =>
  toFaqModels(AWARD_FAQS.faqs, FAQ_AWARDS_TAG)

const GetGlobalFaq = async (): Promise<FaqModel[]> => toFaqModels(GENERAL_FAQS.faqs)

export {GetFaqByEventCode, GetGlobalFaq}
