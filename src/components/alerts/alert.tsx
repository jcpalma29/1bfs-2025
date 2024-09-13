import { useCallback, useState } from "react";
import { useOnMount } from "../../hooks/useOnMount";
import Markdown from "markdown-to-jsx";
import { MetronicIconButton } from "../icon/MetronicIconButton";
import React from "react";
import close from "../../../public/static/images/icons/Close.svg";
import { robotoCondensed } from "@/utils/Fonts";

export interface AlertCreateOptions {
  message: string;
  variant?: AlertVariant;
  timeout?: number;
}

export interface AlertData extends AlertCreateOptions {
  key: string;
}

export type AlertVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "warning"
  | "success"
  | "info"
  | "light"
  | "dark"
  | "blue";

export interface AlertProps {
  children: string;
  alertKey: string;
  variant?: AlertVariant;
  timeout?: number;
  onClose?: (key: string) => void;
}

export const Alert = ({
  children,
  variant = "dark",
  timeout,
  alertKey,
  onClose,
}: AlertProps) => {
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  const handleClose = useCallback(() => {
    onClose && onClose(alertKey);
    if (timer) {
      clearTimeout(timer);
    }
  }, [onClose, alertKey, timer]);

  useOnMount(() => {
    if (timeout) {
      const timer = setTimeout(() => {
        handleClose();
      }, timeout);
      setTimer(timer);
    }
  });

  return (
    <div
      className={`alert alert-${variant} p-2 pe-4 bg-white ${robotoCondensed.className}`}
      role="alert"
    >
      <MetronicIconButton
        variant="text"
        path={close}
        size="sm"
        classes={{
          icon: "svg-icon-gray-700",
        }}
        onClick={handleClose}
        tooltip="Close"
      />
      <Markdown>{String(children || "")}</Markdown>
    </div>
  );
};
