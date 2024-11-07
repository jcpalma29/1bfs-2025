import { CustomFieldCreateValue } from "./CustomField"
import { RetailSpeaker } from "./RetailSpeaker"

export interface RetailSpeakerCategoryModel {
    code: string
    name: string
    description?: string
    slug?: string
    isFeatured: boolean
    event?: Event
    cmsSpeakers?: RetailSpeaker[]
    customFieldValues?: CustomFieldCreateValue[]
  }