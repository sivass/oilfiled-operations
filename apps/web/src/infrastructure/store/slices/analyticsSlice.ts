import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'

import { FetchAnalyticsUseCase } from '@/application/analytics/FetchAnalyticsUseCase'
import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'
import type {
  RootState,
  ThunkDependencies,
} from '@/infrastructure/store'

export interface AnalyticsState {
  data: AnalyticsEntity | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error?: string
}

const initialState: AnalyticsState = {
  data: null,
  status: 'idle',
}

export const fetchAnalyticsFromS3 = createAsyncThunk<
  AnalyticsEntity,
  void,
  { state: RootState; extra: ThunkDependencies; rejectValue: string }
>('analytics/fetchFromS3', async (_, { extra, rejectWithValue }) => {
  try {
    const useCase = new FetchAnalyticsUseCase(extra.analyticsRepository)
    return await useCase.execute()
  } catch (error) {
    return rejectWithValue((error as Error).message)
  }
})

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsFromS3.pending, (state) => {
        state.status = 'loading'
        state.error = undefined
      })
      .addCase(fetchAnalyticsFromS3.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.data = action.payload
      })
      .addCase(fetchAnalyticsFromS3.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Unable to load analytics'
      })
  },
})

export const selectAnalyticsState = (state: RootState) => state.analytics

const selectAnalyticsData = (state: RootState) => state.analytics.data

export const selectAnalyticsSummary = createSelector(
  [selectAnalyticsData],
  (entity) => entity?.getSummary(),
)

export default analyticsSlice.reducer

