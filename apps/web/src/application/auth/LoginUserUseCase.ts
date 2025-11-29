import type { AuthCredentials } from '@/domain/auth/entities/AuthCredentials'
import type { AuthResponse, IAuthService } from '@/domain/auth/interfaces/IAuthService'

export class LoginUserUseCase {
  private readonly authService: IAuthService;

  constructor(authService: IAuthService) {
    this.authService = authService;
  }

  async execute(credentials: AuthCredentials): Promise<AuthResponse> {
    if (!credentials.email || !credentials.password) {
      throw new Error('Email and password are required')
    }

    return this.authService.login(credentials)
  }
}

