import { FileModel } from "@/components/models/FileModel"
import { RetailSpeaker } from "./RetailSpeaker"
import { AgendaModel } from "./Agenda"
import { Location } from "./Location"
import { Speaker } from "./Speaker"

export interface Topic {
    code: string
    title: string
    description: string
    startedAt: string
    endedAt: string
    speakers?: Speaker[]
    cmsSpeakers?: RetailSpeaker[]
    cmsModerators?: RetailSpeaker[]
    emsFiles?: FileModel[]
    photo?: FileModel
    presentationFiles: Blob[]
    agenda?: AgendaModel
    location?: Location
    children?: Topic[]
    parent?: Topic
    currentPresentationSlide?: number
    isPresentationStarted?: boolean
    isFeatured: boolean
    topicType?: TopicTypeModel
    isRetail?: boolean
    slug?: string
    tags?: string
  }

  export interface TopicTypeModel {
    code: string
    name: string
  }
  