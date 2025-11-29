import { useMemo, useState } from 'react'

import { RegisterUserUseCase } from '@/application/auth/RegisterUserUseCase'
import type { RegisterUserPayload } from '@/domain/auth/entities/AuthCredentials'
import { AuthService } from '@/infrastructure/api/AuthService'

export const useRegisterUser = () => {
  const [status, setStatus] =
    useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string>()

  const useCase = useMemo(() => new RegisterUserUseCase(new AuthService()), [])

  const register = async (payload: RegisterUserPayload) => {
    try {
      setStatus('loading')
      setError(undefined)
      const user = await useCase.execute(payload)
      setStatus('success')
      return user
    } catch (err) {
      setStatus('error')
      const message =
        err instanceof Error ? err.message : 'Unable to register user'
      setError(message)
      throw err
    }
  }

  return {
    status,
    error,
    register,
  }
}

