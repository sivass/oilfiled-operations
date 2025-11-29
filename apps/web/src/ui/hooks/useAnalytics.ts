import { useCallback, useEffect } from 'react'

import { useAppDispatch, useAppSelector } from '@/infrastructure/store/hooks'
import {
  fetchAnalyticsFromS3,
  selectAnalyticsState,
  selectAnalyticsSummary,
} from '@/infrastructure/store/slices/analyticsSlice'

export const useAnalytics = () => {
  const dispatch = useAppDispatch()
  const analyticsState = useAppSelector(selectAnalyticsState)
  const summary = useAppSelector(selectAnalyticsSummary)

  useEffect(() => {
    if (analyticsState.status === 'idle') {
      dispatch(fetchAnalyticsFromS3())
    }
  }, [analyticsState.status, dispatch])

  const refresh = useCallback(() => {
    dispatch(fetchAnalyticsFromS3())
  }, [dispatch])

  return {
    ...analyticsState,
    summary,
    refresh,
  }
}

