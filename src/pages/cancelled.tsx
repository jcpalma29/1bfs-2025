import React, { useEffect, useState } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import { Button } from "@/components/button/Button";
import { useRouter } from "next/router";
import clsx from "clsx";
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import Link from "next/link";
import { KTSVG } from "@/components/icon/KSTVG";
import logo from "../../public/static/icons/logo.svg";

const Cancelled = () => {
  const router = useRouter();
  const [timer, setTimer] = useState<number>(5);

  useEffect(() => {
    {
      let count = 5;
      const timerx = setInterval(() => {
        count--;
        setTimer(count);
        if (count === 0) {
          clearInterval(timerx);
          router.replace("/tickets");
        }
      }, 1000);

      return () => clearInterval(timerx);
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
          src="/static/images/icons/lottieIcons/lottie-cancelled.json"
          style={{ height: "300px", width: "300px" }}
        />
        <h3 className={clsx("pt-4", monumentExtendedRegular.className)}>
          Payment Failed
        </h3>
        <div className="w-100 d-flex justify-content-center mt-4">
          <p className={robotoCondensed.className}>
            REDIRECTING IN (
            <span className={clsx("mx-1", monumentExtendedRegular.className)}>
              {timer}
            </span>
            )
          </p>
        </div>
        <div className="pt-4 mb-5">
          <Link href="/booking">
            <Button
              id="book-ticket"
              size="md"
              className="text-white px-3 mt-10 ms-1 rounded-pill mb-10 border-0 booking-btn-success"
              type="button"
              variant="text"
            >
              RETRY BOOKING
            </Button>
          </Link>
        </div>
        <Link href="/">
          <KTSVG path={logo} />
        </Link>
      </div>
    </div>
  );
};

export default Cancelled;
