import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'

export interface IAnalyticsRepository {
  getAnalytics(): Promise<AnalyticsEntity>
}

