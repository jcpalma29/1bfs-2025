//TODO update models
export interface BookingModel {
    code: string
    name: string 
}

export interface BookingResponseModel {
    code: string
    status: string
    createdByType: string
    mainCreatorType: string
    isManual: boolean
    paymentStatus: string
    sessionId: string
    total: number
    updatedAt: string
    publishableKey: string
    sessionUrl: string
}

export interface BookingModelCreateParams {
    products: ProductModelCreate[]
    eventCode: string
}

export interface ProductModelCreate {
    code: string
    qty: number
}