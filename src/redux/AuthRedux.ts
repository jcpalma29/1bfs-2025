import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { call, put, select, takeLatest } from "redux-saga/effects";
import { VerifyCustomerBookingAuthToken } from "./axiosCrud";

import { AuthModel, UserModel } from "@/components/models/AuthModel";
import { RootState } from "@/setup/redux/RootReducer";

interface Action {
  type: string;
}

export interface ActionWithPayload<T> extends Action {
  payload?: T;
}

export const actionTypes = {
  LOGIN: "[1BILLION SUMMIT] LOGIN",
  LOGOUT: "[1BILLION SUMMIT] LOGOUT",
  REQUEST: "[1BILLION SUMMIT] REQUEST AUTH",
  FULFILL: "[1BILLION SUMMIT] FULFILL AUTH",
};

export interface IAuthState {
  auth?: AuthModel;
}

const initialAuthState: IAuthState = {};

export const reducer = persistReducer(
  { storage, key: "1bs-auth", whitelist: ["auth"] },
  (
    state: IAuthState = initialAuthState,
    action: ActionWithPayload<IAuthState>
  ) => {
    switch (action.type) {
      case actionTypes.LOGIN: {
        const auth = action.payload?.auth;
        return {
          ...state,
          auth: {
            token: auth?.token,
            user: undefined,
          },
        };
      }

      case actionTypes.REQUEST: {
        return {
          ...state,
        };
      }

      case actionTypes.LOGOUT: {
        return {
          ...state,
          auth: undefined,
        };
      }

      case actionTypes.FULFILL: {
        const auth = action.payload?.auth;
        if (auth?.token) {
          return {
            ...state,
            auth: {
              token: auth.token,
              user: auth.user,
            },
          };
        }
        return state;
      }

      default:
        return state;
    }
  }
);

export const actions = {
  login: (token: string) => {
    return {
      type: actionTypes.LOGIN,
      payload: { auth: { token } },
    };
  },
  logout: () => ({
    type: actionTypes.LOGOUT,
  }),
  requestAuth: () => {
    return {
      type: actionTypes.REQUEST,
    };
  },
  fulfillUser: (user: UserModel, token: string) => {
    return {
      type: actionTypes.FULFILL,
      payload: {
        auth: {
          user,
          token,
        },
      },
    };
  },
};
// Saga
export function* saga() {
  yield takeLatest(
    actionTypes.LOGIN,
    function* ({ payload }: ActionWithPayload<IAuthState>) {
      try {
        const token = payload?.auth?.token;
        if (token) {
          yield put(actions.requestAuth());
        } else {
          console.error("Token is missing.");
        }
      } catch (error) {
        console.error("Error during login saga:", error);
      }
    }
  );

  yield takeLatest(actionTypes.REQUEST, function* () {
    try {
      const state: IAuthState = yield select((state: RootState) => state.auth);
      const token = state.auth?.token;
      if (token) {
        const { data } = yield call(VerifyCustomerBookingAuthToken, token);
        yield put(actions.fulfillUser(data?.user, data?.token));
      } else {
        console.error("Token not found in REQUEST.");
      }
    } catch (e) {
      console.error("Error during token verification:", e);
    }
  });
}
