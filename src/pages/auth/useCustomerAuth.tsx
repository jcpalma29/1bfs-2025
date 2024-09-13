import { RootState } from '@/setup'
import {useCallback, useMemo} from 'react'
import { useSelector } from 'react-redux'

export const useCustomerAuth = () => {
  const user = useSelector((state: RootState) => state.auth.user)

  const getUser = useCallback(() => {
    if (!user) {
      throw new Error('User is not logged in.')
    }
    return user
  }, [user])

  const isFirstLogin = useCallback(() => {
    return getUser().isFirstLogin
  }, [getUser])

  return useMemo(() => {
    if (user) {
      return {
        getUser,
        isFirstLogin,
      }
    }
  }, [user, getUser, isFirstLogin])
}
