import { TextInputProps } from '@/components/textInput/TextInput'
import {FormikContextType} from 'formik'
import {useCallback} from 'react'

export type UseFormikTextInputHelpersProps = Pick<
  TextInputProps,
  'errorMessage' | 'isTouched' | 'onBlur' | 'onChange' | 'value'
>
export const useFormikTextInputHelpers = (formik: FormikContextType<any>) => {
  const getProps = useCallback(
    (name: string): UseFormikTextInputHelpersProps => {
      return {
        ...formik.getFieldProps(name),
        errorMessage: formik.errors[name] as string,
        isTouched: formik.touched[name] as boolean,
      }
    },
    [formik]
  )

  return {
    getProps,
  }
}
