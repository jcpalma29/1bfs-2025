import { EVENT_CODE } from "@/config/env";
import fetchPlus from "../middleware/FetchPlus";
import { ProductCategory } from "../types/ProductCategory";

const GetProductsGroupByCategory = async (): Promise<ProductCategory[]> => {
  try {
    const res = await fetchPlus(`/product/grouped/${EVENT_CODE}`);
    const data: ProductCategory[] = await res.json();
    return Promise.resolve(data);
  } catch (error) {
    return Promise.reject([]);
  }
};

export { GetProductsGroupByCategory };
