import { TicketListModel } from "@/components/models/TicketModel";
import { useMemo } from "react";
import share from "../../../../public/static/images/icons/share.svg";
import { KTSVG } from "@/components/icon/KSTVG";
import { Button } from "react-bootstrap";

export interface TicketTableActionsProps {
  onShare?: (data: TicketListModel) => void;
  data: TicketListModel;
  loading?: boolean;
}

export const TicketTableRowActions = ({
  data,
  onShare,
  loading,
}: TicketTableActionsProps) => {
  const shareButton = useMemo(() => {
    return (
      <Button
        variant="gray"
        className="border-0"
        onClick={() => onShare?.(data)}
        disabled={loading}
      >
        <KTSVG path={share} />
      </Button>
    );
  }, [data, loading, onShare]);

  return <>{shareButton}</>;
};
