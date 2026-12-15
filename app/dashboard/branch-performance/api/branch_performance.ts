import config from "@/config";
import { Common } from "@/lib/api/common";
import { HttpAuthService } from "@/lib/httpService";
import { authService } from "@/lib/auth";
import { IResponse } from "@/types/utils";
import {
  IBranchWiseExposure,
  IBranchWiseFund,
  IBranchWiseMargin,
  ITurnoverStatus,
} from "@/types/branchPerformance";
import { ITargetGenerated } from "@/types/dailyTurnoverPerformance";
import { CashCodeNegativeBalance, RMAuctionInfo, RMOffMarketInfo } from "@/types/rmPerformance";

class BranchPerformanceAPI extends Common {
  constructor(private http: HttpAuthService) {
    super();
  }
  getTurnoverStatus(branch: string) {
    if (branch) {
      return this.http.get<IResponse<ITurnoverStatus[]>>(
        `dashboards/branchwise-turnover-status/?branch=${branch}`,
      );
    } else {
      return this.http.get<IResponse<ITurnoverStatus[]>>(
        "dashboards/branchwise-turnover-status/",
      );
    }
  }
  getBranchWiseFundStatus(branch: string) {
    if (branch) {
      return this.http.get<IResponse<IBranchWiseFund[]>>(
        `dashboards/branchwise-fund-status/?branch=${branch}`,
      );
    } else {
      return this.http.get<IResponse<IBranchWiseFund[]>>(
        "dashboards/branchwise-fund-status/",
      );
    }
  }
  getBranchWiseMarginStatus(branch: string) {
    if (branch) {
      return this.http.get<IResponse<IBranchWiseMargin[]>>(
        `dashboards/branchwise-margin-status/?branch=${branch}`,
      );
    } else {
      return this.http.get<IResponse<IBranchWiseMargin[]>>(
        "dashboards/branchwise-margin-status/",
      );
    }
  }

  getBranchWiseExposureStatus(branch: string) {
    if (branch) {
      return this.http.get<IResponse<IBranchWiseExposure[]>>(
        `dashboards/branchwise-exposure-status/?branch=${branch}`,
      );
    } else {
      return this.http.get<IResponse<IBranchWiseExposure[]>>(
        "dashboards/branchwise-exposure-status/",
      );
    }
  }
  getDailyTurnoverPerformance(branch: string) {
    if (branch) {
      return this.http.get<IResponse<ITargetGenerated[]>>(
        `dashboards/daily-trade-performance/?branch=${branch}`,
      );
    } else {
      return this.http.get<IResponse<ITargetGenerated[]>>(
        "dashboards/daily-trade-performance/",
      );
    }
  }
  getRMWiseAuctionMarket(branch: string, year?: number) {
    if (branch && year) {
      return this.http.get<IResponse<RMAuctionInfo[]>>(
        `dashboards/rm-wise-auction-market/?branch=${branch}&year=${year}`,
      );
    }
    if (branch) {
      return this.http.get<IResponse<RMAuctionInfo[]>>(
        `dashboards/rm-wise-auction-market/?branch=${branch}`,
      );
    }
    if (year) {
      return this.http.get<IResponse<RMAuctionInfo[]>>(
        `dashboards/rm-wise-auction-market/?year=${year}`,
      );
    }
    return this.http.get<IResponse<RMAuctionInfo[]>>(
      "dashboards/rm-wise-auction-market/",
    );
  }
  getRMWiseOffMarket(branch: string, year?: number) {
    if (branch && year) {
      return this.http.get<IResponse<RMOffMarketInfo[]>>(
        `dashboards/rm-wise-off-market/?branch=${branch}&year=${year}`,
      );
    }
    if (branch) {
      return this.http.get<IResponse<RMOffMarketInfo[]>>(
        `dashboards/rm-wise-off-market/?branch=${branch}`,
      );
    }
    if (year) {
      return this.http.get<IResponse<RMOffMarketInfo[]>>(
        `dashboards/rm-wise-off-market/?year=${year}`,
      );
    }
    return this.http.get<IResponse<RMOffMarketInfo[]>>(
      "dashboards/rm-wise-off-market/",
    );
  }

  getCashCodesNegativeBalance(branch: string) {
    if (branch) {
      return this.http.get<IResponse<CashCodeNegativeBalance[]>>(
        `dashboards/rm/cash-codes-negative-balance/?branch=${branch}`,
      );
    } else {
      return this.http.get<IResponse<CashCodeNegativeBalance[]>>(
        "dashboards/rm/cash-codes-negative-balance/",
      );
    }
  }
}

const httpAuthService = new HttpAuthService(config.apiURL, authService);

export const branchPerformanceAPI = new BranchPerformanceAPI(httpAuthService);
