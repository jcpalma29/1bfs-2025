export interface ApiTreeNode<T extends ApiTreeNode<T>> {
    code: string
    name: string
    title?: string
    children?: T[]
  }
  