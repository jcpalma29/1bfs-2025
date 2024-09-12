import { createContext, useContext, useState, ReactNode } from "react";
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel";

type ProductCategoriesContextType = {
  productCategories: ProductCategoryModel[] | null;
  setProductCategories: (categories: ProductCategoryModel[] | null) => void;
};

const ProductCategoriesContext = createContext<
  ProductCategoriesContextType | undefined
>(undefined);

export const ProductCategoriesProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [productCategories, setProductCategories] = useState<
    ProductCategoryModel[] | null
  >(null);
  return (
    <ProductCategoriesContext.Provider
      value={{ productCategories, setProductCategories }}
    >
      {children}
    </ProductCategoriesContext.Provider>
  );
};

export const useProductCategories = () => {
  const context = useContext(ProductCategoriesContext);
  if (!context) {
    throw new Error(
      "useProductCategories must be used within a ProductCategoriesProvider"
    );
  }
  return context;
};
