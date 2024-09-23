import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { ProductCategory } from "../types/ProductCategory";
import { ProductModel } from "../types/Product";

const GetProductsGroupByCategory = async (): Promise<ProductCategory[]> => {
  try {
    const res = await fetchPlus(`/product/grouped/${EVENT_CODE}`);
    const data: ProductCategory[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

const GetProductsByCodes = async (codes: string[]): Promise<ProductModel[]> => {
  try {
    const res = await fetchPlus(`/product/details`, {
      method: "POST",
      body: JSON.stringify({ codes }),
    });
    const data: ProductModel[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

export { GetProductsGroupByCategory, GetProductsByCodes };
