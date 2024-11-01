export interface Location {
  code: string;
  name: string;
  type: string;
  description?: string;
  isFeatured: boolean;
  slug?: string;
}

export interface TopicLocationModel {
  code: string
  name: string
}