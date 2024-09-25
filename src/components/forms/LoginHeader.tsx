import { useMemo } from "react";
import { monumentExtendedRegular } from "@/utils/Fonts";

interface LoginHeaderProps {
  authToken: string | undefined;
  isSignup?: boolean;
}

export const LoginHeader = ({
  authToken,
  isSignup = false,
}: LoginHeaderProps) => {
  const heading = useMemo(() => {
    if (authToken) {
      return (
        <div className="text-center mb-10">
          <h1 className={`text-dark mb-3 ${monumentExtendedRegular.className}`}>
            Enter OTP
          </h1>
          <div
            className={`text-gray-400 fw-bold fs-4 ${monumentExtendedRegular.className}`}
          >
            Check your email for the OTP
          </div>
        </div>
      );
    } else {
      return (
        <div className="text-center mb-10">
          <h1 className="text-dark mb-3">Sign In</h1>
          {/* <div className="text-gray-400 fw-bold fs-4">Enter email</div> */}
        </div>
      );
    }
  }, [authToken]);

  if (isSignup) {
    return (
      <div className="text-center my-5">
        <h1 className={`text-dark mb-3 ${monumentExtendedRegular.className}`}>
          Enter Guest Details
        </h1>
        <div className="text-gray-400 fw-bold fs-4">
          {/* Enter details to register */}
        </div>
      </div>
    );
  }

  return heading;
};
