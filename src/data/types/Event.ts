export interface EventModel {
    code: string
    name: string
    slug?: string
    description?: string
    instructions?: string
    startedAt: string
    endedAt: string
    isDefault: boolean
    isClosed: boolean
    isRfid: boolean
    isGuestLogin: boolean
    isAuthCodeRequired: false,
    isRegistration: false,
    registrationUrl: string
    displayOnApp: boolean
    isSport: boolean
    allowImport: boolean
    isTimeslot: boolean
    isEncrypted: boolean
    allowDelegate: boolean
    updatedAt: string
    typeCode: string
}