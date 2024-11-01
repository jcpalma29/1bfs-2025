import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { put, takeLatest, select, call } from 'redux-saga/effects'
import { AgendaModel } from '@/data/types/Agenda'
import { GetAgendaByDay, GetAgendaDateRange } from '@/data/api/Agenda'
import { RootState } from '@/setup/redux/RootReducer'

interface Action {
  type: string
}

export interface ActionWithPayload<T> extends Action {
  payload?: T
}

export interface IAgendaState {
  agenda?: AgendaModel[]
  error?: string
  dateRange?: string[]
  loading?: boolean
}

const initialState: IAgendaState = {
  agenda: [],
  dateRange: [],
  loading: false,
  error: undefined,
}

export const actionTypes = {
  GET_AGENDA: '[1BILLION SUMMIT] AGENDA',
  GET_AGENDA_SUCCESS: '[1BILLION SUMMIT] AGENDA SUCCESS',
  GET_AGENDA_FAILED: '[1BILLION SUMMIT] AGENDA FAILED',
  GET_DATE_RANGE: '[1BILLION SUMMIT] GET DATE RANGE',
  GET_DATE_RANGE_SUCCESS: '[1BILLION SUMMIT] DATE RANGE SUCCESS',
  GET_DATE_RANGE_FAILED: '[1BILLION SUMMIT] DATE RANGE FAILED',
  CLEAR_AGENDA: '[1BILLION SUMMIT] CLEAR AGENDA',
}

export const reducer = persistReducer(
  { storage, key: 'agenda', whitelist: ['agenda', 'dateRange'] },
  (state = initialState, action: ActionWithPayload<IAgendaState>) => {
    switch (action.type) {
      case actionTypes.GET_AGENDA:
        return { ...state, loading: true }
      case actionTypes.GET_AGENDA_SUCCESS:
        return { ...state, agenda: action.payload?.agenda, loading: false }
      case actionTypes.GET_AGENDA_FAILED:
        return { ...state, error: 'Failed to load agenda', loading: false }
      case actionTypes.CLEAR_AGENDA:
        return { ...state, agenda: undefined }

      case actionTypes.GET_DATE_RANGE:
        return { ...state, loading: true }
      case actionTypes.GET_DATE_RANGE_SUCCESS:
        return { ...state, dateRange: action.payload?.dateRange, loading: false }
      case actionTypes.GET_DATE_RANGE_FAILED:
        return { ...state, error: 'Failed to load date range', loading: false }

      default:
        return state
    }
  }
)

export const actions = {
  getAgenda: (filter?: any, isSearch = false) => ({
    type: actionTypes.GET_AGENDA,
    payload: { filter, isSearch },
  }),
  getAgendaSuccess: (data: AgendaModel[]) => ({
    type: actionTypes.GET_AGENDA_SUCCESS,
    payload: { agenda: data },
  }),
  getAgendaFailed: () => ({ type: actionTypes.GET_AGENDA_FAILED }),
  getAgendaDateRange: () => ({ type: actionTypes.GET_DATE_RANGE }),
  getDateRangeSuccess: (data: string[]) => ({
    type: actionTypes.GET_DATE_RANGE_SUCCESS,
    payload: { dateRange: data },
  }),
  getDateRangeFailed: () => ({ type: actionTypes.GET_DATE_RANGE_FAILED }),
}

function* fetchDateRangeSaga() {
  const currentRange: string[] = yield select((state: RootState) => state.agenda.dateRange)
  if (!currentRange || currentRange.length === 0) {
    try {
      const dateRange: string[] = yield call(GetAgendaDateRange)
      console.log('dateRange', dateRange);
      yield put(actions.getDateRangeSuccess(dateRange))
    } catch {
      yield put(actions.getDateRangeFailed())
    }
  }
}

function* fetchAgendaSaga(action: ActionWithPayload<{ filter: any; isSearch: boolean }>) {
  const { filter, isSearch } = action.payload || {}
  const currentAgenda: AgendaModel[] = yield select((state: RootState) => state.agenda.agenda)

  if (!currentAgenda || currentAgenda.length === 0 || isSearch) {
    try {
      const data: AgendaModel[] = yield call(GetAgendaByDay, filter)
      yield put(actions.getAgendaSuccess(data))
    } catch {
      yield put(actions.getAgendaFailed())
    }
  }
}

export function* saga() {
  yield takeLatest(actionTypes.GET_AGENDA, fetchAgendaSaga)
  yield takeLatest(actionTypes.GET_DATE_RANGE, fetchDateRangeSaga)
}
