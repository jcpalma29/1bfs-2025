import { Layout } from "@/components/Layout";
import clsx from "clsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { HomePage } from "./home/HomePage";

export default function Home() {
import { useOnChange } from "@/hooks/useOnChange";
import { montserrat } from "../../public/static/fonts/fonts";

export interface ServerSideProps {
  productCategories: ProductCategoryModel[] | null;
}
export const getServerSideProps: GetServerSideProps<
  ServerSideProps
> = async () => {
  let productCategories: ProductCategoryModel[] | null = null;
  const event = EVENT_CODE;
  try {
    const productCategoriesData = await GetProductCategories(event);

    productCategories = productCategoriesData.data;
  } catch (err: any) {
    console.log("err", err);
    // return {
    //   redirect: {
    //     destination: "/404",
    //     permanent: false,
    //   },
    // };
  }

  return {
    props: {
      productCategories,
    },
  };
};

export default function Home({ productCategories }: ServerSideProps) {
  const { setProductCategories } = useProductCategories();

  useOnChange(productCategories, () => {
    if (productCategories && productCategories?.length > 0) {
      setProductCategories(productCategories);
    }
  });
  return (
    <div className={montserrat.className}>
      <Layout>
        <div id="landing_page" className="landing-content">
          <div>
            <HomePage />
          </div>

            <div className={clsx("btn-bg-secondary-gradient-right")}>
              <div className="container-xxl px-4 px-xxl-0">
                <div className="row justify-content-end">
                  <div className="col-6 col-md-3">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
  );
}
