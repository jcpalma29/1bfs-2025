import { TableActionModalProps } from "@/hooks/useTableActionModal"
import { ChangeEvent, useCallback, useMemo, useState } from "react"
import { useOnChange } from "@/hooks/useOnChange"
import { SweetAlert } from "./SweetAlert"
import { HorizontalDivider } from "../utils/formatter/HorizontalDivider"
import { Button } from "react-bootstrap"
import { TextInput } from "../textInput/TextInput"
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts"
import clsx from "clsx"

export interface TicketShareModalProps extends TableActionModalProps {
  onSubmit: (firstName: string, lastName: string, email: string) => void
}

export const TicketShareModal = ({
  isOpen,
  onClose,
  onSubmit,
}: TicketShareModalProps) => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState<string | null>(null)


  const handleSubmit = useCallback(() => {
    if (firstName && lastName && email) {
      onSubmit(firstName, lastName, email)
    }
  }, [onSubmit, firstName, lastName, email])

  const handleFirstName = useCallback((value: string) => {
    setFirstName(value)
  }, [])
  const handleLastName = useCallback((value: string) => {
    setLastName(value)
  }, [])

  const handleEmailValidation = (value: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(value)) {
      setEmailError("Please enter a valid email address")
    } else {
      setEmailError(null)
    }
  }
  const handleEmail = useCallback((value: string) => {
    setEmail(value)
    handleEmailValidation(value)
  }, [])

  useOnChange(isOpen, () => {
    if (!isOpen) {
      setFirstName("")
      setLastName("")
      setEmail("")
    }
  })
  const isValid = useMemo(() => {
    return Boolean(firstName) && Boolean(lastName) && Boolean(email) && !emailError
  }, [email, emailError, firstName, lastName])

  return (
    <SweetAlert
      open={isOpen}
      onClose={onClose}
      showConfirmButton={false}
      customClass={{ htmlContainer: "overflow-visible" }}
    >
      <div className="text-start">
        <div>
          <h3 className={clsx(`${monumentExtendedRegular.className}`)}>
            Share Ticket
          </h3>
          <HorizontalDivider />
          <div className="pt-3">
            <TextInput
              isRequired
              noMargin
              placeholder="Enter First Name"
              label="First Name"
              labelClassName={`${monumentExtendedRegular.className}`}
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
              labelClassName={`${monumentExtendedRegular.className}`}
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
              labelClassName={`${monumentExtendedRegular.className}`}
              inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
              errorClassName={`${robotoCondensed.className}`}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleEmail(e.target.value)
              }
              value={email}
            />
          </div>
        </div>
        <div className="d-flex justify-content-end my-4">
          <Button
            className={clsx(
              "border-0 text-white px-3 mb-1 ms-1 rounded-pill",
              "gray-btn"
            )}
            onClick={onClose}
            size="sm"
          >
            Back
          </Button>
          <Button
            disabled={!isValid}
            className={clsx(
              "border-0 text-white px-3 mb-1 ms-1 rounded-pill",
              "booking-btn"
            )}
            variant="primary"
            size="sm"
            onClick={handleSubmit}
          >
            Share
          </Button>
        </div>
      </div>
    </SweetAlert>
  )
}
