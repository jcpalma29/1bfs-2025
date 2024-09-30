import { TableActionModalProps } from "@/hooks/useTableActionModal";
import { ChangeEvent, useCallback, useMemo, useState } from "react";
import { useOnChange } from "@/hooks/useOnChange";
import { TextInput } from "../textInput/TextInput";
import {
  monumentExtendedBold,
  robotoCondensed,
  robotoCondensedBold,
} from "@/utils/Fonts";
import clsx from "clsx";
import { Button, Col, Container, Offcanvas, Row, Stack } from "react-bootstrap";
import { TicketListModel } from "../models/TicketModel";
import TicketDetailCard from "../cards/TicketDetailCard";
import { RecallTicket } from "@/redux/axiosCrud";
import { useAlerts } from "../alerts/useAlerts";
import { useLoadingState } from "@/hooks/useLoadingState";
import { PUBLIC_FILE_URL } from "@/config/env";
import { Image } from "react-bootstrap";

export interface TicketCancelModalProps extends TableActionModalProps {
  ticket: TicketListModel;
  onRefresh?: () => void;
}

export const TicketCancelModal = ({
  isOpen,
  onClose,
  ticket,
  onRefresh,
}: TicketCancelModalProps) => {
  const { pushError, push } = useAlerts();
  const { isLoading, isKeyLoading, setIsLoading } = useLoadingState();

  const onCancelTicket = useCallback(async (code: string) => {
    const doneLoading = setIsLoading(code);
    try {
      await RecallTicket(code);
      push({
        message: `Successfully cancelled.`,
        timeout: 5000,
        variant: "success",
      });
      onClose();
      onRefresh && onRefresh();
    } catch (e: any) {
      pushError(e);
      onClose();
    } finally {
      doneLoading();
    }
  }, []);

  return (
    <Offcanvas
      className={"py-0"}
      show={isOpen}
      placement="bottom"
      onHide={onClose}
    >
      <Offcanvas.Header closeButton className="">
        <Container>
          <Row>
            <Col lg={6} md={9} sm={10} xs={9} className="mx-auto">
              <h1 className={`${robotoCondensedBold.className}`}>
                CANCEL TICKET
              </h1>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Header>
      <Offcanvas.Body className="mt-0 ">
        <Container className="p-0 ">
          <Row className="p-0">
            <Col lg={6} md={9} sm={10} xs={10} className="mx-auto">
              <Col className={` mt-0 `}>
                <Stack direction="horizontal" gap={3} className=" mb-0">
                  {ticket.childCustomer?.photo ? (
                    <Image
                      alt={ticket.childCustomer?.firstName}
                      src={`${PUBLIC_FILE_URL}/${ticket.childCustomer?.photo?.slug}?w=70&h=70`}
                      fluid
                      rounded
                      className="customer-img"
                    />
                  ) : (
                    <div
                      className={`avatar-code align-content-center text-center rounded ${robotoCondensedBold.className}`}
                    >
                      <span>{ticket.childCustomer?.avatarCode}</span>
                    </div>
                  )}
                  <div>
                    {ticket.childCustomer?.firstName && (
                      <h3 className={`${robotoCondensedBold.className} mb-1`}>
                        {ticket.childCustomer?.firstName}{" "}
                        {ticket?.childCustomer?.lastName}
                      </h3>
                    )}
                    {ticket.childCustomer?.email && (
                      <p className={`m-0 ${robotoCondensed.className}`}>
                        {ticket.childCustomer?.email}
                      </p>
                    )}
                  </div>
                </Stack>
              </Col>
            </Col>
          </Row>
          <Row className="p-0 ">
            <Col
              xl={6}
              lg={6}
              md={9}
              sm={10}
              xs={10}
              className="mx-auto justify-content-center d-flex "
            >
              <Container className="gx-0">
                <Row>
                  <Col
                    xl={4}
                    lg={5}
                    md={5}
                    sm={6}
                    xs={7}
                    className={` mt-3 px-0 card-ticket align-items-center shadow`}
                  >
                    <TicketDetailCard ticket={ticket} />
                  </Col>
                  <Col sm={5} xs={12} lg={7} md={5} className=" ">
                    <Row className="px-lg-3  px-md-3 px-sm-0 px-xs-0">
                      <Col className="mt-3">
                        <h4 className={` ${robotoCondensed.className}`}>
                          Are you sure?
                        </h4>
                      </Col>
                    </Row>

                    <Row className="px-lg-3 px-sm-0 px-md-3 mt-1 d-flex">
                      <Col className="px-0 mt-1">
                        <Button
                          size="sm"
                          variant="default"
                          className="me-3"
                          onClick={() => onCancelTicket(ticket?.code)}
                        >
                          <span className={`fs-4 ${robotoCondensed.className}`}>
                            YES
                          </span>
                        </Button>

                        <Button
                          size="sm"
                          variant="default"
                          className="cancel-share-btn"
                          onClick={() => onClose()}
                        >
                          <span
                            className={`fs-4 text-white ${robotoCondensed.className}`}
                          >
                            CANCEL
                          </span>
                        </Button>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </Container>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Body>
    </Offcanvas>
  );
};
