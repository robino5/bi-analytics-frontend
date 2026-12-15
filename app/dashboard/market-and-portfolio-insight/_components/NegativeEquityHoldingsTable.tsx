"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import NegativeEquityHoldingInvestorsTable from "./NegativeEquityHoldingInvestorsTable";
import { MarketNegativeEquityHoldingScrip } from "../types";
import { numberToMillionsString } from "@/lib/utils";

interface Props {
  records: MarketNegativeEquityHoldingScrip[];
}

type SortColumn =
  | "companyName"
  | "freeQty"
  | "lockQty"
  | "totalQuantity"
  | "totalInvestor"
  | "avgPrice"
  | "ltp"
  | "marketValue"
  | "lastWeekPrice";
type SortState = { key: SortColumn; direction: "asc" | "desc" };

const columns: {
  key: SortColumn;
  label: string;
  alignRight?: boolean;
}[] = [
  { key: "companyName", label: "Company Name" },
  { key: "freeQty", label: "Free Quantity", alignRight: true },
  { key: "lockQty", label: "Locked Quantity", alignRight: true },
  { key: "totalQuantity", label: "Total Quantity", alignRight: true },
  { key: "totalInvestor", label: "Total Investors", alignRight: true },
  { key: "avgPrice", label: "Average Price", alignRight: true },
  { key: "ltp", label: "LTP", alignRight: true },
  { key: "marketValue", label: "Market Value", alignRight: true },
  { key: "lastWeekPrice", label: "Last Week Price", alignRight: true },
];

const formatNumber = (value: number | string, maximumFractionDigits = 2) => {
  const numericValue = Number(value);
  return Number.isFinite(numericValue)
    ? new Intl.NumberFormat("en-BD", { maximumFractionDigits }).format(
        numericValue,
      )
    : value;
};

export default function NegativeEquityHoldingsTable({ records }: Props) {
  const [selectedCompanyCode, setSelectedCompanyCode] = useState<string | null>(
    null,
  );
  const [sort, setSort] = useState<SortState>({
    key: "totalQuantity",
    direction: "desc",
  });
  const sortedRecords = [...records].sort((first, second) => {
    const firstValue =
      sort.key === "totalQuantity"
        ? first.freeQty + first.lockQty
        : first[sort.key];
    const secondValue =
      sort.key === "totalQuantity"
        ? second.freeQty + second.lockQty
        : second[sort.key];
    const firstNumeric = Number(firstValue);
    const secondNumeric = Number(secondValue);
    const isNumeric =
      String(firstValue).trim() !== "" &&
      String(secondValue).trim() !== "" &&
      Number.isFinite(firstNumeric) &&
      Number.isFinite(secondNumeric);
    const comparison = isNumeric
      ? firstNumeric - secondNumeric
      : String(firstValue).localeCompare(String(secondValue), undefined, {
          numeric: true,
          sensitivity: "base",
        });

    return sort.direction === "asc" ? comparison : -comparison;
  });

  return (
    <Table wrapperClassName="max-h-[720px] overflow-auto">
      <TableHeader className="sticky top-0 z-10 bg-table-header">
        <TableRow className="hover:bg-table-header">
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
              className={`whitespace-nowrap font-bold text-black ${
                column.alignRight ? "text-right" : ""
              } ${column.key === "ltp" ? "bg-amber-300 text-amber-950" : ""}`}
            >
              <button
                type="button"
                className={`inline-flex w-full items-center gap-1 ${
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
      {records.length ? (
        sortedRecords.map((record, index) => {
          const isSelected = selectedCompanyCode === record.companyCode;

          return (
            <TableBody key={`${record.companyCode}-${index}`}>
                <TableRow
                  className={
                    index % 2 === 0
                      ? "bg-table-odd-row hover:bg-table-even-row-hover"
                      : "bg-table-even-row hover:bg-table-even-row-hover"
                  }
                >
                  <TableCell className="max-w-[180px] whitespace-normal break-words font-medium">
                    {record.companyName}
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words text-right">
                    {formatNumber(record.freeQty, 0)}
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words text-right">
                    {formatNumber(record.lockQty, 0)}
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words text-right">
                    {formatNumber(record.freeQty + record.lockQty, 0)}
                  </TableCell>
                  <TableCell className="text-right">
                    <button
                      type="button"
                      className="inline-flex min-w-16 items-center justify-center rounded-full border border-[#BBAB8C] bg-[#DED0B6] px-3 py-1 text-xs font-bold tabular-nums text-[#3d3323] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#cdbb9e] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f7e62] focus-visible:ring-offset-2"
                      onClick={() =>
                        setSelectedCompanyCode(
                          isSelected ? null : record.companyCode,
                        )
                      }
                      aria-label={`View ${formatNumber(record.totalInvestor, 0)} investors holding ${record.companyName}`}
                      aria-expanded={isSelected}
                      aria-controls={
                        isSelected
                          ? `investors-${record.companyCode}`
                          : undefined
                      }
                    >
                      {formatNumber(record.totalInvestor, 0)}
                    </button>
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words text-right">
                    {formatNumber(record.avgPrice, 2)}
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words bg-amber-200 text-right text-amber-950 hover:bg-amber-100">
                    {formatNumber(record.ltp)}
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words text-right">
                    {numberToMillionsString(record.marketValue)}
                  </TableCell>
                  <TableCell className="max-w-[130px] whitespace-normal break-words text-right">
                    {formatNumber(record.lastWeekPrice)}
                  </TableCell>
                </TableRow>
                {isSelected && (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="min-w-0 max-w-full bg-muted/30"
                    >
                      <div>
                        <div className="mb-2 flex justify-end">
                          <button
                            type="button"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-red-600 text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                            onClick={() => setSelectedCompanyCode(null)}
                            aria-label={`Close investors for ${record.companyName}`}
                          >
                            <X aria-hidden="true" className="h-4 w-4" />
                          </button>
                        </div>
                        <NegativeEquityHoldingInvestorsTable
                          companyName={record.companyName}
                          id={`investors-${record.companyCode}`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                )}
            </TableBody>
          );
        })
      ) : (
        <TableBody>
          <TableRow>
            <TableCell
              colSpan={9}
              className="h-24 text-center text-muted-foreground"
            >
              No negative-equity holding data found.
            </TableCell>
          </TableRow>
        </TableBody>
      )}
    </Table>
  );
}
