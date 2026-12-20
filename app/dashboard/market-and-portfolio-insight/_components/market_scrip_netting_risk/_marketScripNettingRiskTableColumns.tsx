"use client";

import { ColumnDef } from "@tanstack/react-table";

import { MarketScripNettingRisk } from "../../types";
import { DataTableColumnHeader } from "./_marketScripNettingRiskTableHeader";
import { numberToMillionsString } from "@/lib/utils";

const formatNumber = (value: number) => value.toLocaleString("en-US");
const formatAmount = (value: number) => numberToMillionsString(value);

export const marketScripNettingRiskColumns: ColumnDef<MarketScripNettingRisk>[] =
  [
    {
      accessorKey: "branchName",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Branch Name" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[150px] whitespace-normal break-words">
          {row.original.branchName}
        </div>
      ),
    },
    {
      accessorKey: "investorCode",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={"Investor\nCode"} />
      ),
      cell: ({ row }) => (
        <div className="max-w-[150px] whitespace-normal break-words">
          {row.original.investorCode}
        </div>
      ),
    },
    {
      accessorKey: "investorName",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={"Investor\nName"} />
      ),
      cell: ({ row }) => (
        <div className="max-w-[150px] whitespace-normal break-words">
          {row.original.investorName}
        </div>
      ),
    },
    {
      accessorKey: "traderName",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Trader Name" />
      ),
      cell: ({ row }) => (
        <div className="max-w-[180px] whitespace-normal break-words">
          {row.original.traderName}
        </div>
      ),
    },
    {
      accessorKey: "accType",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={"Account\nType"} />
      ),
      cell: ({ row }) => (
        <div className="max-w-[150px] whitespace-normal break-words">
          {row.original.accType}
        </div>
      ),
    },
    {
      accessorKey: "buyAmount",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Buy Amount" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.buyAmount)}
        </div>
      ),
    },
    {
      accessorKey: "saleAmount",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Sale Amount" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.saleAmount)}
        </div>
      ),
    },
    {
      accessorKey: "buySaleNetAmount",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Buy-Sale Net Amount" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.buySaleNetAmount)}
        </div>
      ),
    },
    {
      accessorKey: "saleBuyNetAmount",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Sale-Buy Net Amount" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.saleBuyNetAmount)}
        </div>
      ),
    },
    {
      accessorKey: "openingBal",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Opening Balance" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.openingBal)}
        </div>
      ),
    },
    {
      accessorKey: "incrementOfLoan",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="LBSL Fund" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.incrementOfLoan)}
        </div>
      ),
    },
  ];
