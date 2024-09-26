import { useMemo } from "react"
import { monumentExtendedRegular, robotoCondensedBold } from "@/utils/Fonts"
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
        
        <div className={`text-center mb-10 ${monumentExtendedRegular.className}`}>
          <h2 className={clsx('text-dark mb-3',)}>
            Enter OTP
          </h2>
          <div
            className={`text-gray-400 fw-bold fs-6 ${monumentExtendedRegular.className}`}
          >
            Check your email for the OTP
          </div>
        </div>
      )
    } else {
      return (
        <div className={`text-center mb-10 ${robotoCondensedBold.className}`}>
          <h1 className="text-dark mb-3">Sign In</h1>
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
