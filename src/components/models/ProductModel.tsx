import { ProductCategoryModel } from "./ProductCategoryModel";

export interface ProductModel {
  code: string;
  name: string;
  price?: number | null;
  qty?: number;
  startedAt: string;
  endedAt: string;
  isSeated: boolean;
  isConsumable: boolean;
  isConvertable: boolean;
  isTimeslot: boolean;
  isAddon: boolean;
  type: ProductTicketType;
  isPod: boolean;
  isPodc: boolean;
  productCategory?: ProductCategoryModel;
  updatedAt: string;
  order: number;
}
export type ProductTicketType = "card" | "e-ticket" | "sticker" | "bundle";
