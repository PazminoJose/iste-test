"use client";
import {
  Loader,
  Pagination,
  Table,
  TableScrollContainerProps,
} from "@mantine/core";
import { ReactNode, useMemo } from "react";
import { Pagination as PaginationType } from "../types/pagination.type";

export type DataTableColumn<T> = {
  accessorKey: keyof T;
  header: string;
  cell?: (value: T[keyof T]) => ReactNode;
};

interface DataTableProps<T> {
  Toolbar?: ReactNode;
  data: T[];
  rowCount: number;
  columns: DataTableColumn<T>[];
  height?: TableScrollContainerProps["maxHeight"];
  state: {
    pagination: PaginationType;
    loading?: boolean;
    onPaginationChange: (value: PaginationType) => void;
  };
}

export default function DataTable<T>({
  data,
  columns,
  height,
  rowCount,
  state,
  Toolbar,
}: DataTableProps<T>) {
  const tableColumns = useMemo(
    () => (
      <Table.Tr>
        {columns.map((column) => (
          <Table.Th key={String(column.accessorKey)}>{column.header}</Table.Th>
        ))}
      </Table.Tr>
    ),
    [columns]
  );

  const rows = useMemo(
    () =>
      state.loading ? (
        <Table.Tr>
          <Table.Td colSpan={columns.length}>
            <div className="flex items-center justify-center h-full">
              <Loader />
            </div>
          </Table.Td>
        </Table.Tr>
      ) : (
        data.map((row, rowIndex) => (
          <Table.Tr key={rowIndex}>
            {columns.map((column) => (
              <Table.Td key={String(column.accessorKey)}>
                {column.cell
                  ? column.cell(row[column.accessorKey])
                  : String(row[column.accessorKey])}
              </Table.Td>
            ))}
          </Table.Tr>
        ))
      ),
    [data, columns, state.loading]
  );

  return (
    <Table.ScrollContainer
      minWidth="100%"
      classNames={{
        scrollContainer: "w-full",
      }}
      maxHeight={height}
    >
      <Table highlightOnHover striped>
        <Table.Thead>
          <Table.Tr>
            <Table.Td>
              <div>{Toolbar}</div>
            </Table.Td>
          </Table.Tr>
        </Table.Thead>
        <Table.Thead>{tableColumns}</Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
        <Table.Tfoot>
          <Table.Tr>
            <Table.Td colSpan={columns.length}>
              <div className="flex justify-end">
                <Pagination
                  total={rowCount}
                  value={state.pagination.pageIndex}
                  onChange={(value) =>
                    state.onPaginationChange({
                      ...state.pagination,
                      pageIndex: value,
                    })
                  }
                />
              </div>
            </Table.Td>
          </Table.Tr>
        </Table.Tfoot>
      </Table>
    </Table.ScrollContainer>
  );
}
