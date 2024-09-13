import { AlertContainer } from "@/components/alerts/AlertContainer";
import store, { persistor } from "@/setup/redux/Store";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import "bootstrap/dist/css/bootstrap.min.css";

import "@/styles/globals.scss";
import { StepperStateProvider } from "../hooks/useAuthStepperState";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<div>Loading ...</div>}>
        <StepperStateProvider>
          <Component {...pageProps} />
          <AlertContainer />
        </StepperStateProvider>
      </PersistGate>
    </Provider>
  );
}
