import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'
import type { IAnalyticsRepository } from '@/domain/analytics/repositories/IAnalyticsRepository'

export class FetchAnalyticsUseCase {
  private readonly repository: IAnalyticsRepository;

  constructor(repository: IAnalyticsRepository) {
    this.repository = repository;
  }

  async execute(): Promise<AnalyticsEntity> {
    return this.repository.getAnalytics()
  }
}

