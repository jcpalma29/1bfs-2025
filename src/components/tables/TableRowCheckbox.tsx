export interface TableRowCheckboxProps {
  checked?: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

export const TableRowCheckbox = ({ checked }: TableRowCheckboxProps) => {
  if (checked !== undefined) {
    return (
      <td className="table-checkbox-cell">
        {/* <TableSelectionCheckbox disabled={disabled} checked={checked} onChange={onSelect} /> */}
      </td>
    );
  }
  return null;
};
