import {all} from 'redux-saga/effects'
import {combineReducers} from 'redux'
import * as auth from '../../redux/AuthRedux'
import * as booking from '../../redux/BookingRedux'
import * as global from '../../redux/GlobalRedux'
import * as agenda from '../../redux/AgendaRedux'

export const rootReducer = combineReducers({
  booking: booking.reducer,
  auth: auth.reducer,
  global: global.reducer,
  agenda: agenda.reducer,
})

export type RootState = ReturnType<typeof rootReducer>

export function* rootSaga() {
  yield all([
    booking.saga(),
    auth.saga(),
    agenda.saga()
])
}
