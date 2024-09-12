import "@/styles/globals.scss";
import type { AppProps } from "next/app";
import { Montserrat, Roboto_Condensed } from "next/font/google";
import { ProductCategoriesProvider } from "./booking/useBookingData";

const montserrat = Montserrat({
  weight: "600",
  subsets: ["latin"],
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  weight: "300",
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ProductCategoriesProvider>
      <div className={`${montserrat.className} ${robotoCondensed.className}`}>
        <Component {...pageProps} />
      </div>
    </ProductCategoriesProvider>
  );
}
