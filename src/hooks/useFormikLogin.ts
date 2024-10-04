import {actions} from '../redux/AuthRedux'
import {useCallback, useState} from 'react'
import {FormikContextType} from 'formik'
import { validateMfa, VerifyCustomerBookingAuthToken } from '@/redux/axiosCrud'
import { FormikProps } from '@/components/forms/LoginFields'
import { useAppDispatch } from '@/setup/redux/Store'

interface UseFormikLoginProps {
//   setMfaLink: (value: string) => void
  setAuthToken: (value: string) => void
//   otpInputRef: React.MutableRefObject<HTMLInputElement | null>
}

export const useFormikLogin = ({setAuthToken}: UseFormikLoginProps) => {
  const dispatch = useAppDispatch()
  const [isLoading, setIsLoading] = useState(false);



  const sendRequestByOTP = useCallback(
    async (
      otp: string,
      formik: FormikContextType<FormikProps>,
      authToken: string
    ) => {
      if (otp && authToken) {
        setIsLoading(true);

        try {
          const { data } = await validateMfa(otp, authToken);
          dispatch(actions.login(data.token));
          const verifiedUser = await VerifyCustomerBookingAuthToken(data.token);
          setAuthToken(verifiedUser.token);
          if (verifiedUser) {
            dispatch(actions.fulfillUser(verifiedUser.user, verifiedUser.token));
          }
          return data;
        } catch (e) {
          formik.setFieldValue("otpValue", "");
          formik.setStatus("Invalid OTP");
          return false;
        } finally {
          setIsLoading(false);
        }
      }
      return false;
    },
    [dispatch, setAuthToken]
  );

  return {sendRequestByOTP, isLoading}
}
