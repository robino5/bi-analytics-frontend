"use client";

import PageHeader from "@/components/PageHeader";
import BranchWiseMarginDataTable from "./_branchwise_margin_datatable";
import BranchWiseExposureDataTable from "./_branchwise_exposure_datatable";
import { DataTableCard } from "./data-table";
import { DataTableCard as ActonAndOffMarketDataTale } from "./_component/offmarket_auctionmarket/data-table";
import { DataTableCardTurnover } from "./data-table-turnover";
import { branchWiseFundColumns, branchWiseTurnoverColumns } from "./columns";
import {
  RMAuctionDataColumns,
  RMOffMarketDataColumns,
} from "./_component/offmarket_auctionmarket/columns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "./_component/cash_code_negative_balance/cashCodeNegativeBalanceDataTable";
import { cashCodeNegativeBalanceColumns } from "./_component/cash_code_negative_balance/cashCodeNegativeBalanceColumns";
import BranchFilter from "@/components/branchFilter";
import { useSession } from "next-auth/react";
import { getHeaderDate, numberToMillionsString } from "@/lib/utils";
import { useBranchStore } from "@/lib/stores/branchStore";
import { useQuery } from "@tanstack/react-query";
import { branchPerformanceAPI } from "./api";
import LoadingButton from "@/components/loading";
import { useCallback, useMemo, useState } from "react";
import { CashCodeNegativeBalance } from "@/types/rmPerformance";

export default function BranchPerformance() {
  const { data: session } = useSession();
  const [yearAuctionMarket, setYearActionMarket] = useState(2025);
  const [yearOffMarket, setYearOffMarket] = useState(2025);

  const branch = useBranchStore((state) => state.branch);
  const setBranch = useBranchStore((state) => state.setBranch);

  const { data: turnover, isPending: turnoverPending } = useQuery({
    queryKey: ["turnover", branch],
    queryFn: () => branchPerformanceAPI.getTurnoverStatus(branch),
  });

  const { data: branchWiseFund, isPending: branchWiseFundPending } = useQuery({
    queryKey: ["branchWiseFund", branch],
    queryFn: () => branchPerformanceAPI.getBranchWiseFundStatus(branch),
  });

  const { data: branchWiseMargin, isPending: branchWiseMarginPending } =
    useQuery({
      queryKey: ["branchWiseMargin", branch],
      queryFn: () => branchPerformanceAPI.getBranchWiseMarginStatus(branch),
    });

  const { data: branchWiseExposure, isPending: branchWiseExposurePending } =
    useQuery({
      queryKey: ["branchWiseExposure", branch],
      queryFn: () => branchPerformanceAPI.getBranchWiseExposureStatus(branch),
    });

  const { data: turnoverPerformance, isPending: turnoverPerformancePending } =
    useQuery({
      queryKey: ["turnoverPerformance", branch],
      queryFn: () => branchPerformanceAPI.getDailyTurnoverPerformance(branch),
    });

  const { data: rmWiseAuctionMarket, isPending: rmWiseAuctionMarketPending } =
    useQuery({
      queryKey: ["rmWiseAuctionMarket", branch, yearAuctionMarket],
      queryFn: () =>
        branchPerformanceAPI.getRMWiseAuctionMarket(branch, yearAuctionMarket),
    });

  const { data: rmWiseOffMarket, isPending: rmWiseOffMarketPending } = useQuery(
    {
      queryKey: ["rmWiseOffMarket", branch, yearOffMarket],
      queryFn: () =>
        branchPerformanceAPI.getRMWiseOffMarket(branch, yearOffMarket),
    },
  );
  const {
    data: cashCodesNegativeBalance,
    isPending: cashCodesNegativeBalancePending,
    error: cashCodesNegativeBalanceError,
  } = useQuery({
    queryKey: ["cashCodesNegativeBalance", branch],
    queryFn: () => branchPerformanceAPI.getCashCodesNegativeBalance(branch),
  });

  const cashCodesNegativeBalanceRecords = useMemo(
    () => cashCodesNegativeBalance?.data ?? [],
    [cashCodesNegativeBalance?.data],
  );
  const [filteredCashCodesRecords, setFilteredCashCodesRecords] = useState<{
    source: CashCodeNegativeBalance[];
    records: CashCodeNegativeBalance[];
  } | null>(null);
  const handleFilteredCashCodesChange = useCallback(
    (records: CashCodeNegativeBalance[]) => {
      setFilteredCashCodesRecords({ source: cashCodesNegativeBalanceRecords, records });
    },
    [cashCodesNegativeBalanceRecords],
  );
  const summaryRecords =
    filteredCashCodesRecords?.source === cashCodesNegativeBalanceRecords
      ? filteredCashCodesRecords.records
      : cashCodesNegativeBalanceRecords;
  const totalLedgerBalance = summaryRecords.reduce(
    (total, record) => total + (record.ledgerBalance ?? 0),
    0,
  );

  const isLoading =
    turnoverPending ||
    branchWiseFundPending ||
    branchWiseMarginPending ||
    branchWiseExposurePending ||
    rmWiseAuctionMarketPending ||
    rmWiseOffMarketPending;

  if (isLoading) {
    return <LoadingButton text="Loading..." />;
  }

  const handleBranchChange = (branchId: string) => {
    setBranch(branchId);
  };

  let headerDate = null;

  if (turnoverPerformance?.data) {
    headerDate = getHeaderDate(
      turnoverPerformance?.data[turnoverPerformance?.data.length - 1],
      "tradingDate",
    );
  }

  return (
    <div className="mx-4">
      <title>Branch Performance - LBSL</title>
      <meta name="description" content="branch performance analytics" />
      <PageHeader name={`Branch Performance (${headerDate ?? ""})`}>
        <BranchFilter onChange={handleBranchChange} currentBranch={branch} />
      </PageHeader>
      <Card className="col-span-1 overflow-auto bg-[#033e4a] xl:col-span-6 mb-2">
        <CardHeader className="rounded-tl-lg rounded-tr-lg bg-gradient-to-r from-teal-900 via-teal-600 to-teal-800 p-2">
          <CardTitle className="text-md text-lg text-white">
            Cash Codes Negative Balance
          </CardTitle>
          <p className="text-lg font-bold text-amber-200">
            Overall: {summaryRecords.length} Clients
            {" | "}Ledger Balance: {numberToMillionsString(totalLedgerBalance, 2)}
          </p>
        </CardHeader>
        <CardContent className="mt-3">
          {cashCodesNegativeBalanceError ? (
            <p role="alert" className="text-sm text-red-600">
              {cashCodesNegativeBalanceError?.message || "An error occurred"}
            </p>
          ) : (
            <DataTable
              data={cashCodesNegativeBalanceRecords}
              columns={cashCodeNegativeBalanceColumns}
              onFilteredDataChange={handleFilteredCashCodesChange}
            />
          )}
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 gap-3 mt-2 lg:grid-cols-4">
        {/* RM Wise Auction Market Data Table */}
        {/* <ActonAndOffMarketDataTale
          className="col-span-2 mb-2"
          title="Auction Market (Gsec)"
          subtitle="summary of fund status branch wise"
          columns={RMAuctionDataColumns}
          data={rmWiseAuctionMarket?.data || []}
          setYear={setYearActionMarket}
          year={yearAuctionMarket}
        /> */}

        {/* RM Wise Off Market Data Table */}
        {/* <ActonAndOffMarketDataTale
          className="col-span-2 mb-2"
          title="Off Market (Gsec)"
          subtitle="summary of fund status branch wise"
          columns={RMOffMarketDataColumns}
          data={rmWiseOffMarket?.data || []}
           setYear={setYearOffMarket}
          year={yearOffMarket}
        /> */}

        {/* Branch Wise Turnover Status */}
        <DataTableCardTurnover
          title="Branch Wise Turnover Status"
          subtitle="show data for branch wise turnover"
          className="col-span-1  lg:col-span-2"
          columns={branchWiseTurnoverColumns}
          data={turnover?.data || []}
        />

        {/* Branch Wise Margin Status */}

        {branchWiseMargin?.data && (
          <BranchWiseMarginDataTable records={branchWiseMargin?.data || []} />
        )}

        {/* Branch Wise Exposure Status */}
        {branchWiseExposure?.data && (
          <BranchWiseExposureDataTable
            records={branchWiseExposure?.data || []}
          />
        )}
        {/* Branch Wise Fund Status */}
        <DataTableCard
          className="col-span-2 mb-2"
          title="Branch Wise Fund Status(Till Today)"
          subtitle="summary of fund status branch wise"
          columns={branchWiseFundColumns}
          data={branchWiseFund?.data || []}
        />
      </div>
    </div>
  );
}
