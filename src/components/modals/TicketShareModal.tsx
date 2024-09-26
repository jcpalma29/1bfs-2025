import { TableActionModalProps } from "@/hooks/useTableActionModal";
import { ChangeEvent, useCallback, useMemo, useState } from "react";
import { useOnChange } from "@/hooks/useOnChange";
import { SweetAlert } from "./SweetAlert";
import { HorizontalDivider } from "../utils/formatter/HorizontalDivider";
import { TextInput } from "../textInput/TextInput";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import clsx from "clsx";
import { Button } from "react-bootstrap";

export interface TicketShareModalProps extends TableActionModalProps {
  onSubmit: (firstName: string, lastName: string, email: string) => void;
}

export const TicketShareModal = ({
  isOpen,
  onClose,
  onSubmit,
}: TicketShareModalProps) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubmit = useCallback(() => {
    if (firstName && lastName && email) {
      onSubmit(firstName, lastName, email);
    }
  }, [onSubmit, firstName, lastName, email]);

  const handleFirstName = useCallback((value: string) => {
    setFirstName(value);
  }, []);
  const handleLastName = useCallback((value: string) => {
    setLastName(value);
  }, []);

  const handleEmailValidation = (value: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError(null);
    }
  };
  const handleEmail = useCallback((value: string) => {
    setEmail(value);
    handleEmailValidation(value);
  }, []);

  useOnChange(isOpen, () => {
    if (!isOpen) {
      setFirstName("");
      setLastName("");
      setEmail("");
    }
  });
  const isValid = useMemo(() => {
    return (
      Boolean(firstName) && Boolean(lastName) && Boolean(email) && !emailError
    );
  }, [email, emailError, firstName, lastName]);

  return (
    <SweetAlert
      open={isOpen}
      onClose={onClose}
      showConfirmButton={false}
      customClass={{ htmlContainer: "overflow-visible" }}
    >
      <div className="text-start">
        <div>
          <h3 className={clsx(`${robotoCondensedBold.className} py-2`)}>
            SHARE TICKET
          </h3>
          <HorizontalDivider />
          <div className="pt-3">
            <TextInput
              isRequired
              noMargin
              placeholder="Enter First Name"
              label="First Name"
              labelClassName={`${robotoCondensedBold.className}`}
              inputClassName={`border border-primary ${robotoCondensed.className} h-50px `}
              errorClassName={`${robotoCondensed.className}`}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleFirstName(e.target.value)
              }
              value={firstName}
            />
          </div>
          <div className="pt-3">
            <TextInput
              isRequired
              placeholder="Enter Last Name"
              label="Last Name"
              noMargin
              labelClassName={`${robotoCondensedBold.className}`}
              inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
              errorClassName={`${robotoCondensed.className}`}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleLastName(e.target.value)
              }
              value={lastName}
            />
          </div>
          <div className="pt-3">
            <TextInput
              isRequired
              placeholder="Enter a valid Email"
              label="Email"
              noMargin
              labelClassName={`${robotoCondensedBold.className}`}
              inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
              errorClassName={`${robotoCondensed.className}`}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleEmail(e.target.value)
              }
              value={email}
            />
          </div>
        </div>
        <div className="d-flex justify-content-end mt-4">
          <Button
            className={
              (clsx(
                `border-0 text-white text-uppercase px-3  ms-1 rounded-pill cancel-btn ${robotoCondensed.className}`
              ),
              "cancel-btn")
            }
            variant="default"
            onClick={onClose}
            size="lg"
          >
            <span className={`${robotoCondensed.className}`}>Cancel</span>
          </Button>
          <Button
            disabled={!isValid}
            className={clsx(
              "border-0 text-white px-5  py-2 ms-1 rounded-pill",
              "booking-btn",
              robotoCondensed.className
            )}
            variant="primary"
            size="lg"
            onClick={handleSubmit}
          >
            <span className={`${robotoCondensed.className}`}>Share</span>
          </Button>
        </div>
      </div>
    </SweetAlert>
  );
};
