import { useCallback } from "react";
import {
  MetronicIconButtonProps,
} from "../icon/MetronicIconButton";
import { ColorVariant } from "../button/Button";
import { Button } from "react-bootstrap";

export interface RowActionProps<T>
  extends Omit<MetronicIconButtonProps, "onClick"> {
  onClick?: (data: T) => void;
  data: T;
  variant: ColorVariant;
}

export const RowAction = <T,>({
  onClick,
  data,
  variant,
  ...buttonProps
}: RowActionProps<T>) => {
  const handleOnClick = useCallback(() => {
    if (onClick) {
      onClick(data);
    }
  }, [data, onClick]);

  if (onClick) {
    return (
      <Button
        onClick={handleOnClick}
        {...buttonProps}
        variant={variant}
        size="sm"
      ></Button>
    );
  }
  return null;
};
