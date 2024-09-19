import { Montserrat, Roboto_Condensed } from "next/font/google";
import localFont from "next/font/local";

const montserrat = Montserrat({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  weight: ["300", "700"],
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
});

const robotoCondensedBold = Roboto_Condensed({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-roboto-condensed-bold",
});

const monumentExtendedBold = localFont({
  src: "./fonts/MonumentExtended-Bold.woff",
  variable: "--font-monument-extended-bold",
  display: "swap",
});

const monumentExtendedRegular = localFont({
  src: "./fonts/MonumentExtended-Regular.woff",
  variable: "--font-monument-extended-regular",
  display: "swap",
});

export {
  montserrat,
  robotoCondensed,
  monumentExtendedBold,
  monumentExtendedRegular,
  robotoCondensedBold,
};
