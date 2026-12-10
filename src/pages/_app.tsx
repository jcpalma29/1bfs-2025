import {AlertContainer} from '@/components/alerts/AlertContainer'
import {persistor, store} from '@/setup/redux/Store'
import type {AppProps} from 'next/app'
import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@/styles/globals.scss'
import {StepperStateProvider} from '../hooks/useAuthStepperState'
import {GoogleTagManager} from '@next/third-parties/google'
// import '@/data/middleware/FetchPlus'
import {GTM_CODE} from '@/config/env'
import {wrapper} from '@/setup/redux/Store'

function App({Component, pageProps}: AppProps) {
  return (
    <>
      <Provider store={store}>
        <PersistGate persistor={persistor} loading={null}>
          {() => (
            <StepperStateProvider>
              <Component {...pageProps} />
              <AlertContainer />
            </StepperStateProvider>
          )}
        </PersistGate>
      </Provider>
      {GTM_CODE && GTM_CODE.length > 0 && <GoogleTagManager gtmId={GTM_CODE} />}
    </>
  )
}

export default wrapper.withRedux(App)
