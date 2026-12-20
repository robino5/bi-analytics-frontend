"use client";

import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { format, isValid, parseISO } from "date-fns";
import { CashCodeNegativeBalance } from "@/types/rmPerformance";
import { DataTableColumnHeader } from "./cashCodeNegativeBalanceHeader";

const formatAmount = (value: number, minimumFractionDigits = 0) =>
  value.toLocaleString(undefined, {
    minimumFractionDigits,
    maximumFractionDigits: 2,
  });

const formatTradingDay = (value?: string | null) => {
  if (!value) return "-";

  const date = parseISO(value);
  return isValid(date) ? format(date, "dd-MMM-yyyy") : "-";
};

export type LedgerBalanceFilter = {
  operator: "lt" | "gte";
  value: number;
};

export const cashCodeNegativeBalanceColumns: ColumnDef<CashCodeNegativeBalance>[] =
  [
    {
      accessorKey: "branchName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Branch Name" />
      ),
    },
    {
      accessorKey: "rmName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="RM" />
      ),
      cell: ({ row }) => <div className="text-left">{row.original.rmName}</div>,
    },
    {
      accessorKey: "investorCode",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Investor Code" />
      ),
      cell: ({ row }) => (
        <div className="ml-4 text-left">{row.original.investorCode}</div>
      ),
    },
    {
      accessorKey: "investorName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Investor Name" />
      ),
      cell: ({ row }) => (
        <div className="text-left">{row.original.investorName}</div>
      ),
    },
    {
      accessorKey: "ledgerBalance",
      filterFn: (row, columnId, filterValue: LedgerBalanceFilter) => {
        const balance = row.getValue<number>(columnId);

        switch (filterValue.operator) {
          case "lt":
            return balance < filterValue.value;
          case "gte":
            return balance >= filterValue.value;
        }
      },
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Ledger Balance" />
      ),
      cell: ({ row }) => {
        const value = row.original.ledgerBalance;
        return (
          <div className={cn("ml-4 text-right", value < 0 && "text-red-700")}>
            {formatAmount(value, 2)}
          </div>
        );
      },
    },
    {
      accessorKey: "equity",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Equity" />
      ),
      cell: ({ row }) => (
        <div className="ml-4 text-right">
          {formatAmount(row.original.equity)}
        </div>
      ),
    },
     {
      accessorKey: "lastTradingDay",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Last Trading Day" />
      ),
      cell: ({ row }) => (
        <div className="text-center">
          {formatTradingDay(row.original.lastTradingDay)}
        </div>
      ),
    },
    // {
    //   accessorKey: "exposureOnAll",
    //   header: ({ column }) => (
    //     <DataTableColumnHeader column={column} title="Exposure" />
    //   ),
    //   cell: ({ row }) => (
    //     <div className="ml-4 text-right">
    //       {formatAmount(row.original.exposureOnAll)}
    //     </div>
    //   ),
    // },
  ];
