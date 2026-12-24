export interface MarketSpotDataInvestorDrilldown {
  symbol: string;
  investorCode: string;
  investorName: string;
  accountType: string;
  currentBalance: number;
  ledgerBalance: number;
  spotBuyQty: number;
  spotBuyAmount: number;
  cashDeposit: number;
  nonCashDeposit: number;
  usedExcessLbslFund: number;
  fundUsingLevel: string;
  rmBranch: string;
  rmName: string;
  spotSellQty: number;
  spotSellAmount: number;
  nonSpotSellQty: number;
  nonSpotSellAmount: number;
}

export interface MarketZGroupDataInvestorDrilldown {
  symbol: string;
  investorCode: string;
  investorName: string;
  accountType: string;
  currentBalance: number;
  ledgerBalance: number;
  zBuyQty: number;
  zBuyAmount: number;
  cashDeposit: number;
  nonCashDeposit: number;
  usedExcessLbslFund: number;
  fundUsingLevel: string;
  rmBranch: string;
  rmName: string;
}

export interface MarketScripNettingRisk {
  BranchCode: number;
  branchName: string;
  investorCode: string;
  investorName: string;
  buyAmount: number;
  saleAmount: number;
  buySaleNetAmount: number;
  saleBuyNetAmount: number;
  traderName: string;
  accType: string;
  openingBal: number;
  incrementOfLoan: number;
  totalCompany: number;
}

export interface MarketSnDrilldownPlanAnalysis {
  investorCode: string;
  companyName: string;
  exchange: string;
  maturedQty: number;
  buyQty: number;
  sellQty: number;
  nettedQty: number;
  leftover_RecvQty: number;
  leftoverPayQty: number;
  buyAmount: number;
  sellAmount: number;
  buyAvgPrice: number;
  saleAvgPrice: number;
  netGainLoss: number;
}

export interface MarketNegativeEquityHoldingScrip {
  companyName: string;
  companyCode: string;
  freeQty: number;
  lockQty: number;
  totalInvestor: number;
  avgPrice: number;
  ltp: string | number;
  marketValue: number;
  lastWeekPrice: number;
}

export interface MarketNegativeEquityHoldingInvestor {
  branchName: string;
  investorCode: string;
  investorName: string;
  ledgerBalance: number;
  rmName: string;
  companyName: string;
  freeQty: number;
  lockQty: number;
  costPrice: number;
  costValue: number;
  marketPrice: number;
  marketValue: number;
  profitLossPercentage: number;
  profitLoss: number;
}

export interface EventTypeCount {
  id: number;
  eventType: string;
  eventCount: string;
}