import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { rootReducer, rootSaga } from './RootReducer'
import { createWrapper, HYDRATE } from 'next-redux-wrapper'
import { useDispatch, useSelector } from 'react-redux'

const sagaMiddleware = createSagaMiddleware()

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'agenda'],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

const reducer = (state: any, action: any) => {
  if (action.type === HYDRATE) {
    return {
      ...state,
      ...action.payload,
    }
  }
  return persistedReducer(state, action)
}

export const makeStore = () => {
  const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware: any) =>
      getDefaultMiddleware({ serializableCheck: false }).concat(sagaMiddleware),
    devTools: process.env.NODE_ENV !== 'production',
  })

  sagaMiddleware.run(rootSaga)
  return store
}

export const store = makeStore()
export const persistor = persistStore(store)

export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch
export type RootState = ReturnType<typeof rootReducer>

export const useAppStore = () => store
export const useAppSelector = <TSelected>(selector: (state: RootState) => TSelected): TSelected => {
  return useSelector(selector)
}

export const wrapper = createWrapper(makeStore)
