"use client";

import { ColumnDef } from "@tanstack/react-table";

import { MarketScripNettingRisk } from "../../types";
import { DataTableColumnHeader } from "./_marketScripNettingRiskTableHeader";

const formatNumber = (value: number) => value.toLocaleString("en-US");
const formatAmount = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const getMarketScripNettingRiskColumns = (
  selectedInvestorCode: string | null,
  onToggleCompanyDetails: (_investorCode: string) => void,
): ColumnDef<MarketScripNettingRisk>[] => [
    {
      accessorKey: "branchName",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Branch" />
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
        <DataTableColumnHeader column={column} title={"Code"} />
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
        <DataTableColumnHeader column={column} title={"Name"} />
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
        <DataTableColumnHeader column={column} title="RM" />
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
        <DataTableColumnHeader column={column} title={"Type"} />
      ),
      cell: ({ row }) => (
        <div className="max-w-[150px] whitespace-normal break-words">
          {row.original.accType}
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
      accessorKey: "buyAmount",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Buy" />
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
        <DataTableColumnHeader column={column} title="Sale" />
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
        <DataTableColumnHeader column={column} title="Net Amount (Buy - Sale)" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-right tabular-nums">
            {formatAmount(row.original.buySaleNetAmount)}
          </div>
        );
      },
    },
    {
      accessorKey: "incrementOfLoan",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="LBS Fund" />
      ),
      cell: ({ row }) => (
        <div className="text-right tabular-nums">
          {formatAmount(row.original.incrementOfLoan)}
        </div>
      ),
    },
    {
      accessorKey: "totalCompany",
      enableSorting: true,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Script Count" />
      ),
      cell: ({ row }) => (
        <button
          type="button"
          className="mx-auto flex min-w-16 items-center justify-center rounded-full border border-[#BBAB8C] bg-[#DED0B6] px-3 py-1 text-xs font-bold tabular-nums text-[#3d3323] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#cdbb9e] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f7e62] focus-visible:ring-offset-2"
          onClick={() => onToggleCompanyDetails(row.original.investorCode)}
          aria-label={`View ${formatNumber(row.original.totalCompany)} company details for ${row.original.investorCode}`}
          aria-expanded={selectedInvestorCode === row.original.investorCode}
          aria-controls={
            selectedInvestorCode === row.original.investorCode
              ? `company-details-${row.original.investorCode}`
              : undefined
          }
        >
          {formatNumber(row.original.totalCompany)}
        </button>
      ),
    },
  ];
