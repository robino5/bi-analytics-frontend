"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, ArrowUpDown, Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MarketNegativeEquityHoldingInvestor } from "../types";
import { marketAndTradeInsightAPI } from "../api";
import { numberToMillionsString } from "@/lib/utils";

interface Props {
  companyName: string;
  id: string;
}

const formatNumber = (value: number, maximumFractionDigits = 2) =>
  new Intl.NumberFormat("en-BD", { maximumFractionDigits }).format(value);

type InvestorColumn = keyof MarketNegativeEquityHoldingInvestor;
type SortState = {
  key: InvestorColumn;
  direction: "asc" | "desc";
};

const columns: {
  key: InvestorColumn;
  label: string;
  alignRight?: boolean;
}[] = [
  { key: "investorCode", label: "Investor Code" },
  { key: "investorName", label: "Investor Name" },
  { key: "branchName", label: "Branch" },
  { key: "ledgerBalance", label: "Ledger Balance", alignRight: true },
  { key: "freeQty", label: "Free Qty", alignRight: true },
  { key: "lockQty", label: "Locked Qty", alignRight: true },
  { key: "costPrice", label: "Cost Price", alignRight: true },
  { key: "costValue", label: "Cost Value", alignRight: true },
  { key: "marketPrice", label: "Market Price", alignRight: true },
  { key: "marketValue", label: "Market Value", alignRight: true },
  { key: "profitLoss", label: "Profit/Loss", alignRight: true },
  {
    key: "profitLossPercentage",
    label: "P/L %",
    alignRight: true,
  },
  { key: "rmName", label: "RM Name" },
];

export default function NegativeEquityHoldingInvestorsTable({
  companyName,
  id,
}: Props) {
  const [sort, setSort] = useState<SortState | null>(null);
  const {
    data: response,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["marketNegativeEquityHoldingInvestors", companyName],
    queryFn: ({ signal }) =>
      marketAndTradeInsightAPI.getNegativeEquityHoldingInvestors(
        companyName,
        signal,
      ),
  });

  const investors = useMemo(
    () =>
      response?.data?.filter(
        (investor) =>
          investor.companyName.trim().toLowerCase() ===
          companyName.trim().toLowerCase(),
      ) ?? [],
    [response?.data, companyName],
  );
  const sortedInvestors = useMemo(() => {
    if (!sort) return investors;

    return [...investors].sort((first, second) => {
      const firstValue = first[sort.key];
      const secondValue = second[sort.key];
      const comparison =
        typeof firstValue === "number" && typeof secondValue === "number"
          ? firstValue - secondValue
          : String(firstValue).localeCompare(String(secondValue), undefined, {
              numeric: true,
              sensitivity: "base",
            });

      return sort.direction === "asc" ? comparison : -comparison;
    });
  }, [investors, sort]);

  return (
    <section id={id} aria-label={`Investors holding ${companyName}`}>
      {isLoading ? (
        <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading investors...
        </div>
      ) : isError ? (
        <p className="py-6 text-center text-red-600" role="alert">
          Unable to load holding investors
          {error instanceof Error ? `: ${error.message}` : "."}
        </p>
      ) : investors.length ? (
        <div
          className="w-full min-w-0 max-w-full overflow-x-auto rounded-lg border border-teal-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label={`Investor details for ${companyName}`}
          tabIndex={0}
        >
          <Table
            className="w-full min-w-[1300px] table-fixed"
            wrapperClassName="w-full min-w-0 overflow-visible"
          >
            <TableHeader>
              <TableRow className="border-teal-700 bg-teal-900 hover:bg-teal-900">
                {columns.map((column) => (
                  <TableHead
                    key={column.key}
                    aria-sort={
                      sort?.key === column.key
                        ? sort.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                    className={`whitespace-normal break-words bg-teal-900 p-2 font-bold text-white ${
                      column.alignRight ? "text-right" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className={`inline-flex w-full items-center gap-1 whitespace-normal break-words ${
                        column.alignRight ? "justify-end" : "justify-start"
                      }`}
                      onClick={() =>
                        setSort((current) =>
                          current?.key === column.key
                            ? {
                                key: column.key,
                                direction:
                                  current.direction === "asc" ? "desc" : "asc",
                              }
                            : { key: column.key, direction: "asc" },
                        )
                      }
                    >
                      {column.label}
                      {sort?.key !== column.key ? (
                        <ArrowUpDown aria-hidden="true" className="h-3 w-3" />
                      ) : sort.direction === "asc" ? (
                        <ArrowUp aria-hidden="true" className="h-3 w-3" />
                      ) : (
                        <ArrowDown aria-hidden="true" className="h-3 w-3" />
                      )}
                    </button>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="text-foreground">
              {sortedInvestors.map((investor, index) => (
                <TableRow
                  key={`${investor.investorCode}-${index}`}
                  className={
                    index % 2 === 0
                      ? "border-teal-400 bg-teal-200 text-slate-900 transition-colors hover:bg-teal-500"
                      : "border-teal-300 bg-teal-200 text-slate-900 transition-colors hover:bg-teal-500"
                  }
                >
                  <TableCell className=" whitespace-normal break-words font-medium">
                    {investor.investorCode}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words">
                    {investor.investorName}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {investor.branchName}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {numberToMillionsString(investor.ledgerBalance)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {formatNumber(investor.freeQty, 0)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {formatNumber(investor.lockQty, 0)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {formatNumber(investor.costPrice)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {numberToMillionsString(investor.costValue)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {formatNumber(investor.marketPrice)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {numberToMillionsString(investor.marketValue)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {numberToMillionsString(investor.profitLoss)}
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words text-right tabular-nums">
                    {formatNumber(investor.profitLossPercentage)}%
                  </TableCell>
                  <TableCell className=" whitespace-normal break-words">
                    {investor.rmName}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p className="py-6 text-center text-muted-foreground">
          No investors found holding {companyName}.
        </p>
      )}
    </section>
  );
}
