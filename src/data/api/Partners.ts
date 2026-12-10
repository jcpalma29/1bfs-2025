import {Partner} from '../types/Partner'
import {STATIC_PARTNERS} from '../static/partners'

const GetPartners = async (): Promise<Partner[]> => STATIC_PARTNERS

export {GetPartners}
