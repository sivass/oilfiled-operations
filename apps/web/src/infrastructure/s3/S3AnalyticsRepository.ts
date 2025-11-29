import axios from "axios";
import type { AxiosInstance } from "axios";

import { AnalyticsEntity } from "@/domain/analytics/entities/AnalyticsEntity";
import type { IAnalyticsRepository } from "@/domain/analytics/repositories/IAnalyticsRepository";
import type { WellStatusPoint } from "@/domain/analytics/valueObjects/WellStatus";

interface AnalyticsApiResponse {
  wellStatus: WellStatusPoint[];
  productionTrend: { date: string; barrels: number }[];
  lastUpdated?: string;
}

export class S3AnalyticsRepository implements IAnalyticsRepository {
  private readonly client: AxiosInstance;
  constructor(client: AxiosInstance) {
    this.client = client;
    this.client = axios.create({
      timeout: 10000,
    });
  }

  async getAnalytics(): Promise<AnalyticsEntity> {
    const endpoint =
      import.meta.env.VITE_S3_ANALYTICS_URL ?? "/mocks/analytics.json";
    const response = await this.client.get<AnalyticsApiResponse>(endpoint);
    const payload = response.data;
    return AnalyticsEntity.create({
      wellStatus: payload.wellStatus,
      productionTrend: payload.productionTrend,
      lastUpdated: payload.lastUpdated ?? new Date().toISOString(),
    });
  }
}
