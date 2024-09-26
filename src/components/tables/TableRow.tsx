import { ComponentType, ReactNode, useCallback, useMemo } from "react";
import { TableColumn, TableColumnOptions } from "./TableColumn";
import { GroupedTableData } from "./Table";
import { TableRowCheckbox } from "./TableRowCheckbox";

export type TableRowId = string | number;

export interface TableActionProps<T> {
  data: T;
}

export interface TableRowProps<T = Record<string, any>> {
  columns: TableColumnOptions<T>[];
  data: T;
  actions?: (data: T) => ReactNode;
  onSelect?: (id: TableRowId) => void;
  onRowSelect?: (id: TableRowId) => void;
  checked?: boolean;
  id: TableRowId;
  hiddenColumns?: string[];
  expanded?: boolean;
  expansion?: ComponentType<{ data: T }>;
  onExpandToggle?: (id: TableRowId, expanded: boolean) => void;
  disableCheckbox?: boolean;
  hideExpansion?: boolean;
  paddingStart?: number;
  groupData?: GroupedTableData<T>;
  className?: string;
  isAllCheckBoxDisabled?: boolean;
}

export const TableRow = <T extends Record<string, any>>({
  columns,
  data,
  actions,
  onSelect,
  hiddenColumns,
  checked,
  id,
  expansion,
  expanded,
  disableCheckbox,
  // onExpandToggle,
  // hideExpansion,
  paddingStart = 0,
  groupData,
  className,
  onRowSelect,
  isAllCheckBoxDisabled = false,
}: TableRowProps<T>) => {
  const handleOnSelect = useCallback(() => {
    if (onSelect) {
      onSelect(id);
    }
  }, [onSelect, id]);

  // const handleOnExpandToggle = useCallback(() => {
  //   if (onExpandToggle) {
  //     onExpandToggle(id, !expanded)
  //   }
  // }, [onExpandToggle, id, expanded])

  const isColumnHidden = useCallback(
    (column: string) => {
      if (hiddenColumns) {
        return hiddenColumns.includes(column);
      }
      return false;
    },
    [hiddenColumns]
  );

  const handleRowClicked = useCallback(() => {
    if (onRowSelect) {
      onRowSelect(id);
    }
  }, [id, onRowSelect]);

  const columnNodes = useMemo(() => {
    return columns.reduce<ReactNode[]>((acc, column, index) => {
      if (!isColumnHidden(column.field)) {
        acc.push(
          <TableColumn
            key={column.field}
            data={data}
            options={column}
            groupData={groupData}
            isFirstIndex={index === 0 && checked === undefined ? true : false}
          />
        );
      }
      return acc;
    }, []);
  }, [checked, columns, data, groupData, isColumnHidden]);

  const actionColumn = useMemo(() => {
    if (actions) {
      const actionNode = actions(data);
      return (
        <td>
          <div className="table-action-container">{actionNode}</div>
        </td>
      );
    }
    return null;
  }, [actions, data]);

  const paddingStartNodes = useMemo(() => {
    const nodes: ReactNode[] = [];

    for (let i = 0; i < paddingStart; i++) {
      nodes.push(<td key={i}></td>);
    }

    return nodes;
  }, [paddingStart]);

  const expansionRow = useMemo(() => {
    if (expansion && expanded) {
      const Expansion = expansion;
      let colSpan = columns.length + 1 + paddingStart;

      if (actions) {
        colSpan++;
      }
      if (checked !== undefined) {
        colSpan++;
      }

      return (
        <tr>
          <td colSpan={colSpan}>
            <Expansion data={data} />
          </td>
        </tr>
      );
    }
  }, [
    actions,
    checked,
    columns.length,
    data,
    expanded,
    expansion,
    paddingStart,
  ]);

  {
    /* TODO: change the icon for this */
  }
  // const expandButton = useMemo(() => {
  //   if (!hideExpansion) {
  //     return (
  //       <td className='text-end w-30px' onClick={handleOnExpandToggle}>

  //         <MetronicIconButton
  //           iconType='Navigation'
  //           iconName={expanded ? 'Angle-down' : 'Angle-right'}
  //           size='sm'
  //           variant='text'
  //         />
  //       </td>
  //     )
  //   }
  //   return null
  // }, [expanded, handleOnExpandToggle, hideExpansion])

  return (
    <>
      <tr
        style={{
          cursor: onRowSelect ? "pointer" : "default",
          fontSize: "14px",
        }}
        className={className}
        onClick={() => !isAllCheckBoxDisabled && handleRowClicked()}
      >
        <TableRowCheckbox
          disabled={disableCheckbox}
          onSelect={() => handleOnSelect()}
          checked={checked}
        />
        {paddingStartNodes}
        {/* {expandButton} */}
        {columnNodes}
        {actionColumn}
      </tr>
      {expansionRow}
    </>
  );
};
