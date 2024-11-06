import { FileModel } from "@/components/models/FileModel"
import { CustomFieldCreateValue } from "./CustomField"
import { EventModel } from "./Event"
import { RetailSpeakerCategoryModel } from "./RetailSpeakerCategory"

export interface RetailSpeaker {
    code: string
    firstName: string
    lastName?: string
    salutation?: string
    name?: string
    bio?: string
    email: string
    mobile?: string
    gender?: string
    dob: string
    designation?: string
    speakerOrganization?: string
    nationality?: string
    residence?: string
    linkedin?: string
    tags?: string
    isFeatured: boolean
    order?: number
    event?: EventModel
    photo?: FileModel
    customFieldValues?: CustomFieldCreateValue[]
    cmsSpeakerGroup?: RetailSpeakerCategoryModel
  }