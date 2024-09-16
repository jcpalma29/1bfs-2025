
import { BaseFileInputValue } from '../inputs/FileInput/BaseFileInputValue'
import { FileInputValueCollection } from '../inputs/FileInput/FileInputValueCollection'

export interface FileModel {
  code: string
  name: string
  size: number
  type: string
  slug: string
}

export type FileBlobToFileInputValueCollection<
  T extends {file: Blob},
  File extends BaseFileInputValue
> = Omit<T, 'file'> & {file: FileInputValueCollection<File>}
