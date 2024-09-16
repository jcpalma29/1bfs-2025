import { KTSVG } from "@/components/icon/KSTVG";
import React from "react";
import error from "../../public/static/images/icons/payment-error.svg";
import { Button } from "@/components/button/Button";
import { useRouter } from "next/router";
import clsx from "clsx";
import { monumentExtendedBold, monumentExtendedRegular } from "@/utils/Fonts";

const Cancelled = () => {
  const router = useRouter();

  const onClickBtn = () => {
    router.push("/booking");
  };
  return (
    <div className={clsx("container-fluid success-page", monumentExtendedRegular.className)}>
      <div className="container bg-white col">
        <div className="col py-5">
          <KTSVG path={error} className="pt-5" />
          <h2 className={clsx("pt-5", monumentExtendedBold.className)}>Your payment was Cancelled!</h2>
          <h5 >Please try again</h5>
        </div>
        <div className="col py-3">
          <Button
            id="book-ticket"
            size="md"
            className="text-white px-3 mb-1 ms-1 rounded-pill mb-10 border-0 booking-btn-rainbow"
            onClick={onClickBtn}
            type="button"
            variant="text"
          >
            BACK TO BOOKING
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cancelled;
