import React, { useEffect, useState } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import { Button } from "@/components/button/Button";
import { useRouter } from "next/router";
import clsx from "clsx";
import { monumentExtendedRegular } from "@/utils/Fonts";
import Link from "next/link";
import { KTSVG } from "@/components/icon/KSTVG";
import logo from "../../public/static/icons/logo.svg";

const Success = () => {
  const router = useRouter();

  const onClickBtn = () => {
    router.push("/");
  };

  useEffect(() => {
    {
      setTimeout(() => {
        router.push("/");
      }, 5000);
    }
  }, [router]);

  return (
    <div
      className={clsx(
        "d-flex justify-content-center booking-background-wrapper align-items-center vh-100",
        monumentExtendedRegular.className
      )}
    >
      <div className="text-center text-white">
        <Player
          autoplay
          loop={true}
          src="/static/images/icons/lottieIcons/lottie-success.json"
          style={{ height: "300px", width: "300px" }}
        />
        <h2 className={clsx("pt-4 fs-5-", monumentExtendedRegular.className)}>
          Your payment was successful
        </h2>
        <h5>Thank you for the payment</h5>
        <div className="pt-4 mb-5">
          <Button
            id="success-ticket"
            size="md"
            className="text-white px-3 mb-1 ms-1 rounded-pill mb-10 border-0 booking-btn"
            onClick={onClickBtn}
            type="button"
            variant="text"
          >
            BACK TO HOME
          </Button>
        </div>
        <Link href="/">
          <KTSVG path={logo} />
        </Link>
      </div>
    </div>
  );
};

export default Success;
