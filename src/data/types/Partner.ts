import { PartnerCategory } from "./PartnerCategory";
import { Photo } from "./Photo";

export interface Partner {
  code?: string;
  name?: string;
  link?: string;
  isFeatured?: boolean;
  partnerCategory?: PartnerCategory;
  photo?: Photo;
}
