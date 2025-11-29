import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { renderHook } from '@testing-library/react'

import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'
import analyticsReducer from '@/infrastructure/store/slices/analyticsSlice'
import userSessionReducer from '@/infrastructure/store/slices/userSessionSlice'
import { useAnalytics } from '@/ui/hooks/useAnalytics'

describe('useAnalytics hook', () => {
  it('returns summary data from the store', () => {
    const entity = AnalyticsEntity.create({
      wellStatus: [
        { status: 'active', count: 3 },
        { status: 'offline', count: 1 },
      ],
      productionTrend: [],
      lastUpdated: 'today',
    })

    const store = configureStore({
      reducer: {
        analytics: analyticsReducer,
        userSession: userSessionReducer,
      },
      preloadedState: {
        analytics: { data: entity, status: 'succeeded' as const },
        userSession: {
          token: null,
          user: null,
          status: 'idle' as const,
        },
      },
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    )

    const { result } = renderHook(() => useAnalytics(), { wrapper })

    expect(result.current.summary?.totalWells).toBe(4)
  })
})

