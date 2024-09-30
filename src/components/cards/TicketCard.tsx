import React, { useCallback } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { TicketListModel } from "../models/TicketModel";
import TicketDetailCard from "./TicketDetailCard";
import PaginationHelper from "../tables/PaginationHelper";
import { useFilterState } from "@/hooks/useFilterState";
import { FilterModel } from "../models/FilterModel";

interface TicketCardProps {
  tickets: TicketListModel[];
  currentPageNumber?: number;
  onFilter: (filter: FilterModel) => void;
  initialFilters?: FilterModel;
  isSharedTab?: boolean;
  totalItems?: number;

  handleShareTicket: (ticket: TicketListModel) => void;
}

const TicketCard = ({
  tickets,
  handleShareTicket,
  isSharedTab,
  onFilter,
  initialFilters,
  totalItems,
  currentPageNumber,
}: TicketCardProps) => {
  const filterState = useFilterState(onFilter, { initialFilters });

  const {
    sortColumn,
    setSortColumn,
    pageNumber,
    pageSize,
    setPageSize,
    setPageNumber,
    setSearch,
    search,
    clearFilters,
    hasFilters,
    advancedFilters,
  } = filterState;

  const handleChangePageNumber = useCallback(
    (pageNumber: number) => {
      setPageNumber(pageNumber);
    },
    [setPageNumber]
  );

  const handleChangePageSize = useCallback(
    (size: number) => {
      setPageSize(size);
    },
    [setPageSize]
  );
  const renderTicketCard = useCallback(
    (ticket: TicketListModel, index: number) => {
      return (
        <Col
          key={index}
          lg={2}
          md={3}
          sm={7}
          xs={8}
          onClick={() => handleShareTicket && handleShareTicket(ticket)}
          className={`mx-3 mb-3 px-0 card-ticket align-items-center shadow`}
        >
          <TicketDetailCard
            ticket={ticket}
            index={index}
            isSharedTab={isSharedTab}
            handleShareTicket={handleShareTicket}
          />
        </Col>
      );
    },
    [handleShareTicket]
  );
  return (
    <Container fluid className="my-3">
      <Row className="g-3 justify-content-center">
        {tickets.map((_ticket, i) => {
          return renderTicketCard(_ticket, i);
        })}
      </Row>
      <Row>
        <Col>
          <PaginationHelper
            currentPageNumber={currentPageNumber || pageNumber}
            currentPageSize={pageSize}
            onChangePageNumber={handleChangePageNumber}
            onChangePageSize={handleChangePageSize}
            total={totalItems}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default TicketCard;
