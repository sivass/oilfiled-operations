import {
  type AnyAction,
  type PayloadAction,
  type ThunkAction,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit'

import { LoginUserUseCase } from '@/application/auth/LoginUserUseCase'
import type { AuthCredentials } from '@/domain/auth/entities/AuthCredentials'
import type { AuthResponse } from '@/domain/auth/interfaces/IAuthService'
import type { UserEntity } from '@/domain/user/entities/UserEntity'
import {
  type PersistedSession,
  sessionStorageService,
} from '@/infrastructure/storage/sessionStorage'
import type {
  RootState,
  ThunkDependencies,
} from '@/infrastructure/store'

export interface UserSessionState {
  token: string | null
  user: UserEntity | null
  status: 'idle' | 'loading' | 'authenticated' | 'error'
  error?: string
}

const initialState: UserSessionState = {
  token: null,
  user: null,
  status: 'idle',
}

export const loginUser = createAsyncThunk<
  AuthResponse,
  AuthCredentials,
  { state: RootState; extra: ThunkDependencies; rejectValue: string }
>('userSession/login', async (credentials, { extra, rejectWithValue }) => {
  try {
    const useCase = new LoginUserUseCase(extra.authService)
    return await useCase.execute(credentials)
  } catch (error) {
    return rejectWithValue((error as Error).message)
  }
})

const userSessionSlice = createSlice({
  name: 'userSession',
  initialState,
  reducers: {
    hydrateSession(state, action: PayloadAction<PersistedSession | null>) {
      if (action.payload) {
        state.token = action.payload.token
        state.user = action.payload.user
        state.status = 'authenticated'
      }
    },
    logout(state) {
      state.token = null
      state.user = null
      state.status = 'idle'
      state.error = undefined
      sessionStorageService.clear()
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = undefined
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'authenticated'
        state.token = action.payload.token
        state.user = action.payload.user
        sessionStorageService.save({
          token: action.payload.token,
          user: action.payload.user,
        })
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.payload ?? 'Authentication failed'
      })
  },
})

export const { logout, hydrateSession } = userSessionSlice.actions

type AppThunk = ThunkAction<void, RootState, ThunkDependencies, AnyAction>

export const loadSessionFromStorage = (): AppThunk => (dispatch) => {
  try {
    const session = sessionStorageService.load()
    dispatch(hydrateSession(session))
  } catch (error) {
    console.error('Unable to hydrate session', error)
  }
}

export const selectIsAuthenticated = (state: RootState) =>
  Boolean(state.userSession.token)
export const selectSession = (state: RootState) => state.userSession

export default userSessionSlice.reducer

