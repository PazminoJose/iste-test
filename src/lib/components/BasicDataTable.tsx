"use client";
import { ReactNode, useMemo } from "react";
import { Pagination as PaginationType } from "../types/pagination.type";

export type BasicDataTableColumn<T> = {
  accessorKey: keyof T;
  header: string;
  cell?: (value: T[keyof T], row: T) => ReactNode;
};

interface BasicDataTableProps<T> {
  Toolbar?: ReactNode;
  data: T[];
  rowCount: number;
  columns: BasicDataTableColumn<T>[];
  height?: number | string;
  state: {
    pagination: PaginationType;
    loading?: boolean;
    onPaginationChange: (value: PaginationType) => void;
  };
}

export default function BasicDataTable<T>({
  data,
  columns,
  height = 500,
  rowCount,
  state,
  Toolbar,
}: BasicDataTableProps<T>) {
  const tableColumns = useMemo(
    () => (
      <tr>
        {columns.map((column) => (
          <th
            key={String(column.accessorKey)}
            className="px-4 py-2 text-left bg-gray-100"
          >
            {column.header}
          </th>
        ))}
      </tr>
    ),
    [columns]
  );

  const rows = useMemo(
    () =>
      state.loading ? (
        <tr>
          <td colSpan={columns.length}>
            <div className="flex items-center justify-center h-32">
              <span className="animate-spin rounded-full border-4 border-gray-300 border-t-blue-500 w-8 h-8 inline-block"></span>
            </div>
          </td>
        </tr>
      ) : data.length === 0 ? (
        <tr>
          <td
            colSpan={columns.length}
            className="text-center py-8 text-gray-400"
          >
            Sin datos
          </td>
        </tr>
      ) : (
        data.map((row, rowIndex) => (
          <tr key={rowIndex} className="hover:bg-gray-50">
            {columns.map((column) => (
              <td
                key={String(column.accessorKey)}
                className="px-4 py-2 border-b border-blue-900"
              >
                {column.cell
                  ? column.cell(row[column.accessorKey], row)
                  : String(row[column.accessorKey] ?? "")}
              </td>
            ))}
          </tr>
        ))
      ),
    [data, columns, state.loading]
  );

  // Simple pagination (page numbers)
  const totalPages = rowCount;
  const { pageIndex } = state.pagination;

  return (
    <div
      className="w-full border border-blue-900 rounded shadow bg-white flex flex-col"
      style={{ maxHeight: height, overflow: "auto" }}
    >
      <div className="p-2">{Toolbar}</div>
      <div className="flex-1 overflow-auto">
        <table className="min-w-full border-collapse">
          <thead>{tableColumns}</thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
      <div className="flex justify-end items-center gap-2 p-2 mt-auto">
        <button
          className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
          onClick={() =>
            state.onPaginationChange({
              ...state.pagination,
              pageIndex: Math.max(1, pageIndex - 1),
            })
          }
          disabled={pageIndex <= 1}
        >
          Anterior
        </button>
        <span>
          Página {pageIndex} de {totalPages}
        </span>
        <button
          className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
          onClick={() =>
            state.onPaginationChange({
              ...state.pagination,
              pageIndex: Math.min(totalPages, pageIndex + 1),
            })
          }
          disabled={pageIndex >= totalPages}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
