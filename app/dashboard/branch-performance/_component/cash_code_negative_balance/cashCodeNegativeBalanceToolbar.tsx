"use client";

import { useState } from "react";
import { Cross2Icon } from "@radix-ui/react-icons";
import { format, isValid, parseISO } from "date-fns";
import { Download } from "lucide-react";
import { Table } from "@tanstack/react-table";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CashCodeNegativeBalance } from "@/types/rmPerformance";
import { DataTableViewOptions } from "./cashCodeNegativeBalanceOptions";
import { LedgerBalanceFilter } from "./cashCodeNegativeBalanceColumns";

interface DataTableToolbarProps {
  table: Table<CashCodeNegativeBalance>;
}

const formatTradingDay = (value?: string | null) => {
  if (!value) return "-";

  const date = parseISO(value);
  return isValid(date) ? format(date, "dd-MMM-yyyy") : "-";
};

export function DataTableToolbar({
  table,
}: DataTableToolbarProps) {
  const [ledgerBalanceOperator, setLedgerBalanceOperator] =
    useState<LedgerBalanceFilter["operator"]>("gte");
  const [ledgerBalanceAmount, setLedgerBalanceAmount] = useState("");
  const isFiltered = table.getState().columnFilters.length > 0;
  const ledgerBalanceColumn = table.getColumn("ledgerBalance");
  const setLedgerBalanceFilter = (
    operator: LedgerBalanceFilter["operator"],
    value: string,
  ) => {
    const numericValue = Number(value);
    setLedgerBalanceAmount(value);
    ledgerBalanceColumn?.setFilterValue(
      value.trim() !== "" && Number.isFinite(numericValue)
        ? { operator, value: numericValue }
        : undefined,
    );
    table.setPageIndex(0);
  };

  const downloadExcel = async () => {
    const records = table
      .getFilteredRowModel()
      .rows.map((row) => row.original);
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Negative Balances");
    worksheet.columns = [
      { header: "Branch Name", key: "branchName", width: 22 },
      { header: "RM", key: "rmName", width: 20 },
      { header: "Investor Code", key: "investorCode", width: 18 },
      { header: "Investor Name", key: "investorName", width: 28 },
      { header: "Last Trading Day", key: "lastTradingDay", width: 18 },
      {
        header: "Ledger Balance",
        key: "ledgerBalance",
        width: 18,
        style: { numFmt: "0.00" },
      },
      { header: "Equity", key: "equity", width: 18 },
      { header: "Exposure", key: "exposureOnAll", width: 18 },
    ];
    worksheet.addRows(
      records.map((record) => ({
        branchName: record.branchName,
        rmName: record.rmName,
        investorCode: record.investorCode,
        investorName: record.investorName,
        lastTradingDay: formatTradingDay(record.lastTradingDay),
        ledgerBalance: record.ledgerBalance,
        equity: record.equity,
        exposureOnAll: record.exposureOnAll,
      })),
    );
    worksheet.getRow(1).font = { bold: true };
    worksheet.autoFilter = "A1:H1";

    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(
      new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
      "cash-codes-negative-balance.xlsx",
    );
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        <Input
          placeholder="Filter investor code..."
          value={
            (table.getColumn("investorCode")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("investorCode")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] bg-lime-50 lg:w-[250px]"
        />
        <Input
          placeholder="Filter RM..."
          value={(table.getColumn("rmName")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("rmName")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] bg-lime-50 lg:w-[200px]"
        />
        <select
          aria-label="Ledger balance comparison"
          value={ledgerBalanceOperator}
          onChange={(event) => {
            const operator = event.target.value as LedgerBalanceFilter["operator"];
            setLedgerBalanceOperator(operator);
            setLedgerBalanceFilter(operator, ledgerBalanceAmount);
          }}
          className="h-8 rounded-md border border-input bg-lime-50 px-2 text-sm"
        >
          <option value="gte"> LB &gt;=</option>
          <option value="lt"> LB &lt;</option>
        </select>
        <Input
          aria-label="Ledger balance amount"
          type="number"
          step="any"
          placeholder="Amount..."
          value={ledgerBalanceAmount}
          onChange={(event) =>
            setLedgerBalanceFilter(
              ledgerBalanceOperator,
              event.target.value,
            )
          }
          className="h-8 w-[130px] bg-lime-50"
        />
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => {
              table.resetColumnFilters();
              setLedgerBalanceAmount("");
              setLedgerBalanceOperator("gte");
            }}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-8"
          onClick={downloadExcel}
        >
          <Download className="mr-2 h-4 w-4" aria-hidden="true" />
          Download Excel
        </Button>
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
