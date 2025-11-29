import type {
  AuthCredentials,
  RegisterUserPayload,
} from '@/domain/auth/entities/AuthCredentials'
import type {
  AuthResponse,
  IAuthService,
} from '@/domain/auth/interfaces/IAuthService'
import type { UserEntity } from '@/domain/user/entities/UserEntity'
import { httpClient } from '@/infrastructure/api/httpClient'

const AUTH_LOGIN_PATH = '/auth/login'
const AUTH_REGISTER_PATH = '/auth/register'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export class AuthService implements IAuthService {
  async login(credentials: AuthCredentials): Promise<AuthResponse> {
    if (import.meta.env.VITE_AUTH_ENDPOINT) {
      const response = await httpClient.post<AuthResponse>(
        AUTH_LOGIN_PATH,
        credentials,
      )
      return response.data
    }

    await delay(300)
    const mockUser: UserEntity = {
      id: `user-${Date.now()}`,
      name: 'Field Supervisor',
      email: credentials.email,
      role: 'supervisor',
    }

    return {
      token: window.btoa(`${credentials.email}-${Date.now()}`),
      user: mockUser,
    }
  }

  async register(payload: RegisterUserPayload): Promise<UserEntity> {
    if (import.meta.env.VITE_AUTH_ENDPOINT) {
      const response = await httpClient.post<UserEntity>(
        AUTH_REGISTER_PATH,
        payload,
      )
      return response.data
    }

    await delay(400)
    return {
      id: `user-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      role: payload.role as UserEntity['role'],
    }
  }
}

