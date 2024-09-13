import { AlertContainer } from "@/components/alerts/AlertContainer";
import store, { persistor } from "@/setup/redux/Store";
import type { AppProps } from "next/app";
import { Montserrat, Roboto_Condensed } from "next/font/google";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import "bootstrap/dist/css/bootstrap.min.css";
import { StepperStateProvider } from "./booking/BookingWizard.tsx/useAuthStepperState";

import "@/styles/globals.scss";
// import { ProductCategoriesProvider } from "./booking/useBookingData"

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
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<div>Loading ...</div>}>
        <div className={`${montserrat.className} ${robotoCondensed.className}`}>
          <StepperStateProvider>
            <Component {...pageProps} />
            <AlertContainer />
          </StepperStateProvider>
        </div>
      </PersistGate>
    </Provider>
  );
}
