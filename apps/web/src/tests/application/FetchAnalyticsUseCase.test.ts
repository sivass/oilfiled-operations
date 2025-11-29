import { FetchAnalyticsUseCase } from '@/application/analytics/FetchAnalyticsUseCase'
import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'
import type { IAnalyticsRepository } from '@/domain/analytics/repositories/IAnalyticsRepository'

class FakeAnalyticsRepository implements IAnalyticsRepository {
  async getAnalytics(): Promise<AnalyticsEntity> {
    return AnalyticsEntity.create({
      wellStatus: [{ status: 'active', count: 1 }],
      productionTrend: [],
      lastUpdated: 'now',
    })
  }
}

describe('FetchAnalyticsUseCase', () => {
  it('delegates to the repository', async () => {
    const repository = new FakeAnalyticsRepository()
    const useCase = new FetchAnalyticsUseCase(repository)

    await expect(useCase.execute()).resolves.toBeInstanceOf(AnalyticsEntity)
  })
})

