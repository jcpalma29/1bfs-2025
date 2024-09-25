import { TicketListModel } from "@/components/models/TicketModel";
import { useMemo } from "react";
import stop from "../../../../public/static/images/icons/stop.svg";
import { KTSVG } from "@/components/icon/KSTVG";
import { Button } from "react-bootstrap";

export interface ShareTicketTableActionsProps {
  onShare?: (data: TicketListModel) => void;
  data: TicketListModel;
  loading?: boolean;
}

export const ShareTicketTableRowActions = ({
  data,
  onShare,
  loading,
}: ShareTicketTableActionsProps) => {
  const shareButton = useMemo(() => {
    return (
      <Button
        variant="gray"
        className="border-0"
        onClick={() => onShare?.(data)}
        disabled={loading}
      >
        <KTSVG path={stop} />
      </Button>
    );
  }, [data, loading, onShare]);

  return <>{shareButton}</>;
};
