import { configureStore } from '@reduxjs/toolkit'

import { AuthService } from '@/infrastructure/api/AuthService'
import { S3AnalyticsRepository } from '@/infrastructure/s3/S3AnalyticsRepository'
import analyticsReducer from '@/infrastructure/store/slices/analyticsSlice'
import userSessionReducer from '@/infrastructure/store/slices/userSessionSlice'

import axios from 'axios'

const axiosInstance = axios.create({
  timeout: 10000,
})

const analyticsRepository = new S3AnalyticsRepository(axiosInstance)
const authService = new AuthService()

export const store = configureStore({
  reducer: {
    analytics: analyticsReducer,
    userSession: userSessionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: {
          analyticsRepository,
          authService,
        },
      },
      serializableCheck: false,
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export interface ThunkDependencies {
  analyticsRepository: S3AnalyticsRepository
  authService: AuthService
}

