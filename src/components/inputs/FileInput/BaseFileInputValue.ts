import { FileModel } from '@/components/models/FileModel'
import {v4 as uuidv4} from 'uuid'

export abstract class BaseFileInputValue {
  public id: string

  constructor(public url: string, public filename: string, id: string = uuidv4()) {
    this.id = id
  }

  public static getUrlFromFileModel(staticUrl: string, file: FileModel) {
    return `${staticUrl}/${file.slug}`
  }

  public abstract toApiValue(): Blob | null
}
