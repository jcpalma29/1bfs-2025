import { v4 as uuidv4 } from 'uuid'
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { AlertData, AlertCreateOptions } from '../components/alerts/alert'

interface Action {
    type: string
  }

interface ActionWithPayload<T> extends Action {
  payload?: T
}

// State interface
export interface IPagesState {
  alerts: AlertData[]
}

// Initial state
const initialAuthState: IPagesState = {
  alerts: [],
}

// Action types
const actionTypes = {
  PUSH_ALERT: '[GLOBAL] PUSH ALERT',
  REMOVE_ALERT: '[GLOBAL] REMOVE ALERT',
}

// REDUCER
export const reducer = persistReducer(
  { storage, key: 'miite-global', whitelist: [] },
  (state: IPagesState = initialAuthState, action: ActionWithPayload<any>) => {
    switch (action.type) {
      case actionTypes.PUSH_ALERT: {
        const newAlerts = [...state.alerts]
        if (action.payload) {
          newAlerts.push(action.payload as AlertData)
        }
        return { ...state, alerts: newAlerts }
      }
      case actionTypes.REMOVE_ALERT: {
        const newAlerts = [...state.alerts]
        if (action.payload) {
          const alertIndex = newAlerts.findIndex(
            (alert) => alert.key === (action.payload as string)
          )
          if (alertIndex >= 0) {
            newAlerts.splice(alertIndex, 1)
          }
        }
        return { ...state, alerts: newAlerts }
      }
      default:
        return state
    }
  }
)

// ACTION CREATORS
export const actions = {
  pushAlert: (options: AlertCreateOptions): ActionWithPayload<AlertData> => ({
    type: actionTypes.PUSH_ALERT,
    payload: {
      ...options,
      key: uuidv4(),
    },
  }),
  removeAlert: (key: string): ActionWithPayload<string> => ({
    type: actionTypes.REMOVE_ALERT,
    payload: key,
  }),
}
