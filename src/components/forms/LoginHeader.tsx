import { useMemo } from "react"
import { monumentExtendedRegular, robotoCondensed, robotoCondensedBold } from "@/utils/Fonts"
import clsx from "clsx"

interface LoginHeaderProps {
  authToken: string | undefined
  isSignup?: boolean
}

export const LoginHeader = ({
  authToken,
  isSignup = false,
}: LoginHeaderProps) => {
  const heading = useMemo(() => {
    if (authToken) {
      return (
        
        <div className={`mb-10 ${robotoCondensedBold.className}`}>
          <h1 className={clsx('text-dark mb-3',)}>
          ENTER ONE-TIME PASSCODE
          </h1>
          <div
            className={`text-gray-400 fs-3 ${robotoCondensed.className}`}
          >
            Check your email for the OTP
          </div>
        </div>
      )
    } else {
      return (
        <div className={`mb-10 ${robotoCondensedBold.className}`}>
          <h1 className="text-dark mb-3">SIGN IN</h1>
          {/* <div className="text-gray-400 fw-bold fs-4">Enter email</div> */}
        </div>
      )
    }
  }, [authToken]) 

  if (isSignup) {
    return (
      <div className={`text-center my-5 ${monumentExtendedRegular.className}`}>
        <h1 className={`text-dark mb-3 ${monumentExtendedRegular.className}`}>
          Enter Guest Details
        </h1>
        <div className="text-gray-400 fw-bold fs-4">
          {/* Enter details to register */}
        </div>
      </div>
    )
  }

  return heading
}
