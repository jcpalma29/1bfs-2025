
  
  export interface TicketPortalModel {
    code: string
    bookingCode: string
    seatRow: string
    seatNo: number
    bookingProductCode: string
    customerCode: string
    customerName: string
    customerType: string
    eventCode: string
    eventIsRfid?: boolean
    eventName: string
    isConsumable: boolean
    isSeated: boolean
    isTimeslot: boolean
    productCode?: string
    productName?: string
    productType?: ProductTicketType
    type?: ProductTicketType
    locationCode: string
    locationName: string
    locationType: string
    qty?: number
    status: TicketModelStatus
    startedAt: string
    endedAt: string
    share?: PortalShareModel
    productIsDownloadable: boolean
  }
  
  export interface TicketListModel {
    code: string
    batchId: number
    addonBatchId?: number
    seatRow: string
    seatNo: number
    referenceCode?: string
    bookingReservationNo?: string
    qty: number
    startedAt: string
    endedAt: string
    isSeated: boolean
    isConsumable: boolean
    isTimeslot: boolean
    status: TicketModelStatus
    bookingProductType: string
    createdAt: string
    updatedAt: string
    organizationCode: string
    organizationName: string
    bookingCode: string
    customerCode: string
    customerName: string
    customerEmail: string
    customerType: string
    mainCustomerCode: string
    mainCustomerName: string
    mainCustomerType: string
    childCustomerCode: string
    childCustomerName: string
    childCustomerType: string
    locationCode: string
    locationName: string
    locationSlug: string
    locationType: string
    productCode: string
    productName: string
    productIsConvertable: boolean
    productType: ProductTicketType
    type: ProductTicketType
    productCategoryName: string
    bookingProductCode: string
    eventCode: string
    eventName: string
    rfid?: string
    reason?: string
    productIsDownloadable: boolean
    displayStatus: TicketModelStatus
  }
  
  export type PortalShareModelStatus = 'active' | 'shared' | 'downloaded' | 'sent'

  export type ProductTicketType = 'card' | 'e-ticket' | 'sticker' | 'bundle'
  
  export interface PortalShareModel {
    code: string
    email: string
    name: string
    createdAt: string
  }
  

  export interface TicketModelCustomer {
    code: string
    name: string
    email: string
    mobile: string
  }
  
  export interface TicketModelEvent {
    code: string
    name: string
    description: string
    startedAt: string
    endedAt: string
    updatedAt: string
    parent?: unknown
  }
  
  export interface TicketModelLocation {
    code: string
    name: string
    description: string
  }


export interface TicketModelBooking {
    code: string
    status: BookingModelProductStatus
    reservationNo?: string
  }
  

  
  export type TicketModelStatus =
    | 'confirmed'
    | 'printed'
    | 'cancelled'
    | 'active'
    | 'closed'
    | 'shared'
    | 'sent'
    | 'converted'
  

  
  export interface TicketModelUpdateParams {
    seatRow: string
    seatNo: string
    startedAt: string
    endedAt: string
  }
  
  export interface TicketModelChangeSeatParams {
    reason: string
    locationCode: string
    seatRow: string
    seatNo: number
  }
  
  export type BookingModelProductStatus =
  | 'pending'
  | 'confirmed'
  | 'disabled'
  | 'printed'
  | 'queue'
  | 'sent'

export interface TicketShareModel {
  ticketCode: string
  firstName: string
  lastName: string
  email: string
}
