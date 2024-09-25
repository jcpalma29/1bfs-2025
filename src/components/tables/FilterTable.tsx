import { useBooleanState } from "@/hooks/useBooleanState";
import { useOnChange } from "@/hooks/useOnChange";
import { ChangeEvent, ReactNode, useCallback, useMemo } from "react";
import { TextInput } from "../textInput/TextInput";
// import { MetronicIconButton } from "../icon/MetronicIconButton"
import { Table, TableProps } from "./Table";
import { TableFilterStateContext } from "./useTableFilterState";
import { FilterModel } from "../models/FilterModel";
import { TableColumnOptions } from "./TableColumn";
import { useFilterState } from "@/hooks/useFilterState";
import { TableSelectionCountLabel } from "./TableSelectCountLabel";
import { PopupFilterButton } from "./ControlledFilterTable/PopupFilterButton/PopupFilterButton";
import PaginationHelper from "./PaginationHelper";
import { useSafeStateUpdate } from "@/hooks/useSateStateUpdate";
import { KTSVG } from "../icon/KSTVG";

export type FilterToolbar = ReactNode;

type FilterTableTableProps<T> = Pick<
  TableProps<T>,
  | "selection"
  | "data"
  | "onSelectionChange"
  | "onRowSelectionChange"
  | "rightToolbar"
  | "idExtractor"
  | "actions"
  | "hiddenColumns"
  | "onHiddenColumnsChange"
  | "title"
  | "expandedRows"
  | "expansion"
  | "onExpandChange"
  | "isSelectDisabled"
  | "hideSelectAll"
  | "groupedData"
  | "expandedGroups"
  | "onExpandedGroupsChange"
  | "grouping"
>;

export interface FilterTableProps<T extends Record<string, any>>
  extends FilterTableTableProps<T> {
  onFilter: (filter: FilterModel) => void;
  noPagination?: boolean;
  totalItems?: number;
  currentPageNumber?: number;
  selectionAction?: ReactNode;
  leftToolbar?: FilterToolbar;
  columns: TableColumnOptions<T>[];
  className?: string;
  initialFilters?: FilterModel;
  advancedFilters?: ReactNode;
  isSelectSingleRow?: boolean;
  additionalPagesSize?: number[];
  isAllCheckBoxDisabled?: boolean;
  noPadding?: boolean;
  onChangePageNumber?: (pageNumber: number) => void;
  onChangePageSize?: (size: number) => void;
  currentPageSize?: number;
  hideSearchBar?: boolean;
}

export const FilterTable = <T extends Record<string, any>>({
  onFilter,
  noPagination,
  totalItems,
  currentPageNumber,
  leftToolbar,
  selectionAction,
  selection,
  data,
  onSelectionChange,
  onRowSelectionChange,
  columns,
  rightToolbar,
  className,
  initialFilters,
  advancedFilters: advancedFiltersNode,
  isSelectSingleRow,
  additionalPagesSize,
  isAllCheckBoxDisabled,
  noPadding = false,
  onChangePageNumber,
  onChangePageSize,
  // currentPageSize,
  groupedData,
  expandedGroups,
  onExpandedGroupsChange,
  grouping,
  hideSearchBar = false,
  ...tableProps
}: FilterTableProps<T>) => {
  const safeUpdate = useSafeStateUpdate();
  const {
    state: isPopupOpen,
    enableState: openPopup,
    disableState: closePopup,
  } = useBooleanState(false);

  useOnChange(data, () => {
    safeUpdate(() => onSelectionChange && onSelectionChange([]));
  });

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

  const handleSearchChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
    },
    [setSearch]
  );

  const searchAction = useMemo(() => {
    return (
      <div className="w-100">
        <div className="table-left-toolbar">
          <TextInput
            className="filter-table-search-input"
            noMargin
            placeholder="Search"
            value={search}
            onChange={handleSearchChange}
          />
          {leftToolbar}
          {hasFilters && (
            <div className="filter-table-clear">
              <KTSVG
                path="/static/images/icons/stop.svg"
                onClick={clearFilters}
              />
            </div>
          )}
        </div>
      </div>
    );
  }, [search, handleSearchChange, leftToolbar, hasFilters, clearFilters]);

  const bodyActions = useMemo(() => {
    return (
      <div className="mt-3">
        <TableSelectionCountLabel count={selection?.length} />
        {selectionAction && (
          <div className="table-left-toolbar">{selectionAction}</div>
        )}
      </div>
    );
  }, [selection?.length, selectionAction]);

  const hasAdvancedFiltersValue = useMemo(() => {
    return Boolean(search || Object.entries(advancedFilters).length);
  }, [advancedFilters, search]);

  const handleChangePageNumber = useCallback(
    (pageNumber: number) => {
      setPageNumber(pageNumber);
      onSelectionChange && onSelectionChange([]);
      if (onChangePageNumber) onChangePageNumber(pageNumber);
    },
    [onSelectionChange, setPageNumber, onChangePageNumber]
  );

  const handleChangePageSize = useCallback(
    (size: number) => {
      setPageSize(size);
      if (onChangePageSize) onChangePageSize(size);
    },
    [setPageSize, onChangePageSize]
  );

  const filterButton = useMemo(() => {
    const hasAdvancedFilterInputs = Boolean(advancedFiltersNode);
    if (hasAdvancedFilterInputs) {
      return (
        <PopupFilterButton
          isOpen={isPopupOpen}
          onClose={closePopup}
          onOpen={openPopup}
          hasAdvancedFilters={hasAdvancedFiltersValue}
        >
          {advancedFiltersNode}
        </PopupFilterButton>
      );
    }
    return null;
  }, [
    advancedFiltersNode,
    closePopup,
    hasAdvancedFiltersValue,
    isPopupOpen,
    openPopup,
  ]);

  return (
    <TableFilterStateContext.Provider value={filterState}>
      <div className={className}>
        <Table
          {...tableProps}
          columns={columns}
          data={groupedData ? undefined : data}
          onSelectionChange={onSelectionChange}
          onRowSelectionChange={onRowSelectionChange}
          isSelectSingleRow={isSelectSingleRow}
          selection={selection}
          leftToolbar={hideSearchBar ? undefined : searchAction}
          sortedColumn={sortColumn}
          onSort={setSortColumn}
          body={bodyActions}
          isAllCheckBoxDisabled={isAllCheckBoxDisabled}
          noPadding={noPadding}
          // groupedData={groupedData}
          expandedGroups={expandedGroups}
          onExpandedGroupsChange={onExpandedGroupsChange}
          grouping={grouping}
          rightToolbar={
            <>
              {rightToolbar}
              {filterButton}
            </>
          }
        />
        {!noPagination && (
          <PaginationHelper
            currentPageNumber={currentPageNumber || pageNumber}
            currentPageSize={pageSize}
            onChangePageNumber={handleChangePageNumber}
            onChangePageSize={handleChangePageSize}
            total={totalItems}
            additionalPagesSize={additionalPagesSize}
          />
        )}
      </div>
    </TableFilterStateContext.Provider>
  );
};

export const INITIAL_TABLE_PAGE_SIZE = 10;
