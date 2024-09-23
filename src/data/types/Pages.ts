export interface AboutUsModel {
  code?: string;
  name?: string;
  description?: string;
  updatedAt?: string;
  pageType?: {
    code: string;
    name: string;
    description: string;
    isMultiple: boolean;
  };
}
