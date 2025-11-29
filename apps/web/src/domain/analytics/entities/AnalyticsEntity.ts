import {
  WellStatusAggregate,
  type WellStatusPoint,
  type WellStatusType,
} from '@/domain/analytics/valueObjects/WellStatus'

export interface ProductionPoint {
  date: string
  barrels: number
}

export interface AnalyticsSummary {
  totalWells: number
  uptimePercentage: number
  offlineWells: number
  maintenanceWells: number
}

export class AnalyticsEntity {
  private readonly wellStatus: WellStatusAggregate;
  public readonly productionTrend: ProductionPoint[];
  public readonly lastUpdated: string;
  
  constructor(
    wellStatus: WellStatusAggregate,
    productionTrend: ProductionPoint[],
    lastUpdated: string,
  ) {
    this.wellStatus = wellStatus
    this.productionTrend = productionTrend
    this.lastUpdated = lastUpdated
  }

  static create(params: {
    wellStatus: WellStatusPoint[]
    productionTrend: ProductionPoint[]
    lastUpdated: string
  }) {
    const sortedTrend = [...params.productionTrend].sort((a, b) =>
      a.date.localeCompare(b.date),
    )

    return new AnalyticsEntity(
      new WellStatusAggregate(params.wellStatus),
      sortedTrend,
      params.lastUpdated,
    )
  }

  getSummary(): AnalyticsSummary {
    return {
      totalWells: this.wellStatus.total,
      uptimePercentage: this.wellStatus.uptimePercentage,
      offlineWells: this.getCountByStatus('offline'),
      maintenanceWells: this.getCountByStatus('maintenance'),
    }
  }

  toChartSeries() {
    return this.wellStatus.points.map((point) => ({
      name: point.status,
      value: point.count,
    }))
  }

  private getCountByStatus(status: WellStatusType) {
    return (
      this.wellStatus.points.find((point) => point.status === status)?.count ??
      0
    )
  }
}

