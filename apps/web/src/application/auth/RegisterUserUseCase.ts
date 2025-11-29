import type { RegisterUserPayload } from '@/domain/auth/entities/AuthCredentials'
import type { IAuthService } from '@/domain/auth/interfaces/IAuthService'
import type { UserEntity } from '@/domain/user/entities/UserEntity'

export class RegisterUserUseCase {
  private readonly authService: IAuthService;

  constructor(authService: IAuthService) {
    this.authService = authService;
  }

  async execute(payload: RegisterUserPayload): Promise<UserEntity> {
    if (!payload.email || !payload.password || !payload.name) {
      throw new Error('All fields are required')
    }
    return this.authService.register(payload)
  }
}

