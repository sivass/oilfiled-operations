import analyticsReducer, {
  fetchAnalyticsFromS3,
} from '@/infrastructure/store/slices/analyticsSlice'
import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'

describe('analytics slice', () => {
  it('returns the initial state', () => {
    const state = analyticsReducer(undefined, { type: 'unknown' })
    expect(state).toEqual({ data: null, status: 'idle' })
  })

  it('handles fulfilled analytics data', () => {
    const entity = AnalyticsEntity.create({
      wellStatus: [{ status: 'active', count: 5 }],
      productionTrend: [],
      lastUpdated: 'today',
    })

    const state = analyticsReducer(
      undefined,
      fetchAnalyticsFromS3.fulfilled(entity, 'request-id', undefined),
    )

    expect(state.status).toBe('succeeded')
    expect(state.data).toBe(entity)
  })
})

