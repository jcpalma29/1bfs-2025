import { RootState } from '@/setup/redux/RootReducer'
import {shallowEqual, useSelector} from 'react-redux'


type SelectorFunc<T> = (state: RootState) => T;

export const useRootStateSelector = <T>(selector: SelectorFunc<T>) => {
  return useSelector(selector, shallowEqual);
};