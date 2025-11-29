import type { AuthCredentials, RegisterUserPayload } from '@/domain/auth/entities/AuthCredentials'
import type { UserEntity } from '@/domain/user/entities/UserEntity'

export interface AuthResponse {
  token: string
  user: UserEntity
}

export interface IAuthService {
  login(credentials: AuthCredentials): Promise<AuthResponse>
  register(payload: RegisterUserPayload): Promise<UserEntity>
}

