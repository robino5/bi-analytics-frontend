"use client";

import { useMemo, useState, type ReactNode } from "react";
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
import { marketAndTradeInsightAPI } from "../../api";
import { MarketSnDrilldownPlanAnalysis } from "../../types";

interface Props {
  investorCode: string;
  id: string;
}

type SortState = {
  key: keyof MarketSnDrilldownPlanAnalysis;
  direction: "asc" | "desc";
};

const columns: {
  key: keyof MarketSnDrilldownPlanAnalysis;
  label: ReactNode;
  alignCenter?: boolean;
}[] = [
  { key: "investorCode", label: "Investor Code" },
  { key: "companyName", label: "Script Name" },
  { key: "exchange", label: "Exchange" , alignCenter: true},
  { key: "maturedQty", label: "Matured Qty", alignCenter: true },
  { key: "buyQty", label: "Buy Qty", alignCenter: true },
  { key: "sellQty", label: "Sell Qty", alignCenter: true },
  { key: "nettedQty", label: "Netted Qty", alignCenter: true },
  { key: "leftover_RecvQty",label: (<span>Leftover <br />Pay Out </span>),alignCenter: true,},
  { key: "leftoverPayQty", label: (<span>Leftover<br />Pay In </span>), alignCenter: true, },
  { key: "buyAvgPrice",label: (<span>Buy<br />Avg. Price</span>), alignCenter: true,},
  { key: "saleAvgPrice",label: ( <span>Sale<br />Avg. Price</span>),alignCenter: true, },
  { key: "netGainLoss",label: ( <span>Realized<br /> Gain/Loss </span>  ),alignCenter: true,},
];

const formatNumber = (value: number, maximumFractionDigits = 2) =>
  new Intl.NumberFormat("en-BD", { maximumFractionDigits }).format(value);

export default function MarketSnDrilldownPlanAnalysisTable({
  investorCode,
  id,
}: Props) {
  const [sort, setSort] = useState<SortState | null>(null);
  const {
    data: response,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["marketSnDrilldownPlanAnalysis", investorCode],
    queryFn: ({ signal }) =>
      marketAndTradeInsightAPI.getMarketSnDrilldownPlanAnalysis(
        investorCode,
        signal,
      ),
  });

  const records = response?.data;
  const sortedRecords = useMemo(() => {
    const data = records ?? [];
    if (!sort) return data;

    return [...data].sort((first, second) => {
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
  }, [records, sort]);

  return (
    <section
      id={id}
      aria-label={`Company trading details for investor ${investorCode}`}
    >
      {isLoading ? (
        <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading company details...
        </div>
      ) : isError ? (
        <p className="py-6 text-center text-red-600" role="alert">
          Unable to load company details
          {error instanceof Error ? `: ${error.message}` : "."}
        </p>
      ) : records?.length ? (
        <div
          className="w-full min-w-0 max-w-full overflow-x-auto rounded-lg border border-teal-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label={`Company trading details for investor ${investorCode}`}
          tabIndex={0}
        >
          <Table
            className="w-full min-w-[1100px] table-fixed"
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
                      column.alignCenter ? "text-center" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className={`inline-flex w-full items-center gap-1 whitespace-normal break-words ${
                        column.alignCenter ? "justify-center" : "justify-start"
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
              {sortedRecords.map((record, index) => (
                <TableRow
                  key={`${record.investorCode}-${record.companyName}-${index}`}
                  className={
                    index % 2 === 0
                      ? "border-teal-400 bg-teal-200 text-slate-900 transition-colors hover:bg-teal-500"
                      : "border-teal-300 bg-teal-200 text-slate-900 transition-colors hover:bg-teal-500"
                  }
                >
                  <TableCell className="whitespace-normal break-words font-medium">
                    {record.investorCode}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words">
                    {record.companyName}
                  </TableCell>
                  <TableCell className="whitespace-normal text-center break-words">
                    {record.exchange}
                  </TableCell>7
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.maturedQty, 0)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.buyQty, 0)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.sellQty, 0)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.nettedQty, 0)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.leftover_RecvQty, 0)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.leftoverPayQty, 0)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.buyAvgPrice)}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words text-center tabular-nums">
                    {formatNumber(record.saleAvgPrice)}
                  </TableCell>
                  <TableCell
                    className={`whitespace-normal break-words text-center tabular-nums ${
                      record.netGainLoss > 0
                        ? " "
                        : record.netGainLoss < 0
                          ? "text-red-700"
                          : ""
                    }`}
                  >
                    {formatNumber(record.netGainLoss)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p className="py-6 text-center text-muted-foreground">
          No company trading details found for investor {investorCode}.
        </p>
      )}
    </section>
  );
}
