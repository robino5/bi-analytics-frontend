"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { numberToMillionsString, successResponse } from "@/lib/utils";
import { IResponse } from "@/types/utils";
import { CashCodeNegativeBalance } from "@/types/rmPerformance";
import { DataTable } from "./cash_code_negative_balance/cashCodeNegativeBalanceDataTable";
import { cashCodeNegativeBalanceColumns } from "./cash_code_negative_balance/cashCodeNegativeBalanceColumns";

interface Props {
  branch?: string;
  trader?: string;
}

export default function CashCodesNegativeBalanceTable({
  branch,
  trader,
}: Props) {
  const { data: session } = useSession();
  const [records, setRecords] = useState<CashCodeNegativeBalance[]>([]);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if ((!branch && !trader) || !session?.user.accessToken) {
      setRecords([]);
      setError(undefined);
      return;
    }

    const controller = new AbortController();
    const params = new URLSearchParams();
    if (branch) params.set("branch", branch);
    if (trader) params.set("trader", trader);

    const fetchRecords = async () => {
      try {
        setError(undefined);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_V1_APIURL}/dashboards/rm/cash-codes-negative-balance/?${params.toString()}`,
          {
            headers: {
              Authorization: `Bearer ${session.user.accessToken}`,
              "Content-Type": "application/json",
            },
            signal: controller.signal,
          },
        );
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const result = (await response.json()) as IResponse<
          CashCodeNegativeBalance[]
        >;
        if (!successResponse(result.status)) {
          throw new Error(result.message || "Unable to load negative balances");
        }
        setRecords(result.data);
      } catch (fetchError) {
        if (controller.signal.aborted) return;
        console.error("Error fetching cash-code negative balances", fetchError);
        setError("Unable to load cash-code negative balances.");
      }
    };

    fetchRecords();
    return () => controller.abort();
  }, [branch, trader, session?.user.accessToken]);

  const visibleRecords = useMemo(
    () =>
      records.filter(
        (record) => Number(record.ledgerBalance.toFixed(2)) !== 0,
      ),
    [records],
  );
  const [filteredRecords, setFilteredRecords] = useState<{
    source: CashCodeNegativeBalance[];
    records: CashCodeNegativeBalance[];
  } | null>(null);
  const handleFilteredDataChange = useCallback(
    (filtered: CashCodeNegativeBalance[]) => {
      setFilteredRecords({ source: visibleRecords, records: filtered });
    },
    [visibleRecords],
  );
  const summaryRecords =
    filteredRecords?.source === visibleRecords
      ? filteredRecords.records
      : visibleRecords;
  const totalLedgerBalance = summaryRecords.reduce(
    (total, record) => total + (record.ledgerBalance ?? 0),
    0,
  );

  return (
    <Card className="col-span-1 overflow-auto bg-[#033e4a] xl:col-span-6">
      <CardHeader className="rounded-tl-lg rounded-tr-lg bg-gradient-to-r from-teal-900 via-teal-600 to-teal-800 p-2">
        <CardTitle className="text-md text-lg text-white">
          Cash Codes Negative Balance
        </CardTitle>
        <p className="text-lg font-bold text-amber-200">
          Overall: {summaryRecords.length} Clients
          {" | "}Ledger Balance: {numberToMillionsString(totalLedgerBalance, 3)}
        </p>
      </CardHeader>
      <CardContent className="mt-3">
        {error ? (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        ) : (
          <DataTable
            data={visibleRecords}
            columns={cashCodeNegativeBalanceColumns}
            onFilteredDataChange={handleFilteredDataChange}
          />
        )}
      </CardContent>
    </Card>
  );
}
