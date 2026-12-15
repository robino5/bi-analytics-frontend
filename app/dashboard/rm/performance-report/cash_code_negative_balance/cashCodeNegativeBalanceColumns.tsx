"use client";

import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { CashCodeNegativeBalance } from "@/types/rmPerformance";
import { DataTableColumnHeader } from "./cashCodeNegativeBalanceHeader";

const formatAmount = (value: number) =>
  value.toLocaleString(undefined, { maximumFractionDigits: 2 });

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
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Ledger Balance" />
      ),
      cell: ({ row }) => {
        const value = row.original.ledgerBalance;
        return (
          <div className={cn("ml-4 text-right", value < 0 && "text-red-700")}>
            {formatAmount(value)}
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
      accessorKey: "exposureOnAll",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Exposure" />
      ),
      cell: ({ row }) => (
        <div className="ml-4 text-right">
          {formatAmount(row.original.exposureOnAll)}
        </div>
      ),
    },
  ];
