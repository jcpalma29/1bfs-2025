export interface FilterModel {
    filters?: Record<string, AdvancedFilterTypes>
    page?: number
    limit?: number
    sortField?: string
    sortOrder?: 'ASC' | 'DESC'
    groupBy?: string
  }
  
  export type AdvancedFilterTypes = string[] | string | undefined | boolean | null
  