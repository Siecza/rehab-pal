import { Table, Text } from "@mantine/core";
import styles from "./DataTable.module.scss";

export type DataTableColumn<T> = {
  key: keyof T;
  label: string;
};

type DataTableProps<T extends { id: string }> = {
  headers: DataTableColumn<T>[];
  rows: T[];
  emptyMessage?: string;
  rowClassName?: string;
  tableClassName?: string;
  onRowClick?: (row: T) => void;
};

export const DataTable = <T extends { id: string }>({
  headers,
  rows,
  emptyMessage = "No data available",
  rowClassName,
  tableClassName,
  onRowClick,
}: DataTableProps<T>) => {
  return (
    <Table
      verticalSpacing="md"
      horizontalSpacing="lg"
      className={[styles.table, tableClassName].filter(Boolean).join(" ")}
    >
      <Table.Thead>
        <Table.Tr>
          {headers.map((header) => (
            <Table.Th key={String(header.key)}>{header.label}</Table.Th>
          ))}
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {rows.length > 0 ? (
          rows.map((row) => (
            <Table.Tr
              key={row.id}
              className={rowClassName}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {headers.map((header) => (
                <Table.Td
                  key={`${row.id}-${String(header.key)}`}
                  data-label={header.label}
                >
                  {String(row[header.key] ?? "—")}
                </Table.Td>
              ))}
            </Table.Tr>
          ))
        ) : (
          <Table.Tr>
            <Table.Td colSpan={headers.length}>
              <Text c="dimmed">{emptyMessage}</Text>
            </Table.Td>
          </Table.Tr>
        )}
      </Table.Tbody>
    </Table>
  );
};
