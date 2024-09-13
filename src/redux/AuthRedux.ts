import { persistReducer } from "redux-persist"
import storage from "redux-persist/lib/storage"
import { call, put, takeLatest } from "redux-saga/effects"
import { VerifyCustomerBookingAuthToken } from "./axiosCrud"

import { AuthModel, UserModel } from "@/components/models/AuthModel"

interface Action {
  type: string
}

export interface ActionWithPayload<T> extends Action {
  payload?: T
}

export const actionTypes = {
  LOGIN: "[1BILLION SUMMIT] LOGIN",
  LOGOUT: "[1BILLION SUMMIT] LOGOUT",
  REQUEST_AUTH: "[1BILLION SUMMIT] REQUEST AUTH",
  FULFILL_AUTH: "[1BILLION SUMMIT] FULFILL AUTH",
}

export interface IAuthState {
  auth?: AuthModel
}

const initialAuthState: IAuthState = {}

export const reducer = persistReducer(
  { storage, key: "1bs-auth", whitelist: ["auth"] },
  (
    state: IAuthState = initialAuthState,
    action: ActionWithPayload<IAuthState>
  ) => {
    switch (action.type) {
      case actionTypes.LOGIN: {
        const auth = action.payload?.auth
        return {
          ...state,
          auth: {
            token: auth?.token,
            user: undefined,
          },
        }
      }

      case actionTypes.REQUEST_AUTH: {
        const auth = action.payload?.auth
        return {
          ...state,
          auth: {
            token: auth?.token,
            user: undefined,
          },
        }
      }

      case actionTypes.LOGOUT: {
        return {
          ...state,
          auth: undefined,
        }
      }
      case actionTypes.FULFILL_AUTH: {
        const auth = action.payload?.auth
        return {
          ...state,
          auth: {
            token: state.auth?.token,
            user: auth?.user,
          },
        }
      }

      default:
        return state
    }
  }
)

export const actions = {
  login: (token: string) => ({
    type: actionTypes.LOGIN,
    payload: { auth: { token } },
  }),
  logout: () => ({
    type: actionTypes.LOGOUT,
  }),
  requestAuth: () => ({
    type: actionTypes.REQUEST_AUTH,
  }),

  fulfillUser: (user: UserModel) => ({
    type: actionTypes.FULFILL_AUTH,
    payload: {
      auth: {
        user,
      },
    },
  }),
}

export function* saga() {
    yield takeLatest(actionTypes.LOGIN, function* () {
        yield put(actions.requestAuth())
      })
    
      yield takeLatest(actionTypes.REQUEST_AUTH, function* refresh({ payload }: ActionWithPayload<IAuthState>) {
        try {
          const token = payload?.auth?.token
          if (token) {
            const { data } = yield call(VerifyCustomerBookingAuthToken, token)
            yield put(actions.fulfillUser(data.user))
          } else {
            console.error('Token not found')
          }
        } catch (err: any) {
          console.error('Error during token verification:', err)
        }
      })
}
