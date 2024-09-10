import {all} from 'redux-saga/effects'
import {combineReducers} from 'redux'
// import * as lang from '../../redux/LanguageRedux'
// import * as signup from '../../redux/SignUpRedux'
import * as global from '../../redux/GlobalRedux'

export const rootReducer = combineReducers({
//   lang: lang.reducer,
//   signup: signup.reducer,
  global: global.reducer,
})

export type RootState = ReturnType<typeof rootReducer>

export function* rootSaga() {
  yield all([
    // lang.saga(), 
    // signup.saga()
])
}
