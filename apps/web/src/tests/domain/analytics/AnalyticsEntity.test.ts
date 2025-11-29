import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'

describe('AnalyticsEntity', () => {
  it('computes summary metrics from well status points', () => {
    const entity = AnalyticsEntity.create({
      wellStatus: [
        { status: 'active', count: 40 },
        { status: 'maintenance', count: 5 },
        { status: 'offline', count: 3 },
      ],
      productionTrend: [],
      lastUpdated: '2025-11-29T12:00:00Z',
    })

    expect(entity.getSummary()).toEqual({
      totalWells: 48,
      uptimePercentage: 83.3,
      offlineWells: 3,
      maintenanceWells: 5,
    })
  })
})

