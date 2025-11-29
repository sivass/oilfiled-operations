import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

import type { AuthCredentials } from '@/domain/auth/entities/AuthCredentials'
import { useAppDispatch, useAppSelector } from '@/infrastructure/store/hooks'
import {
  loginUser,
  logout as logoutAction,
  selectSession,
} from '@/infrastructure/store/slices/userSessionSlice'

export const useAuth = () => {
  const session = useAppSelector(selectSession)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const login = useCallback(
    async (credentials: AuthCredentials) => {
      const resultAction = await dispatch(loginUser(credentials))
      if (loginUser.fulfilled.match(resultAction)) {
        navigate('/dashboard', { replace: true })
      }
      return resultAction
    },
    [dispatch, navigate],
  )

  const logout = useCallback(() => {
    dispatch(logoutAction())
    navigate('/login')
  }, [dispatch, navigate])

  return {
    session,
    login,
    logout,
  }
}

