import { RegisterUserUseCase } from '@/application/auth/RegisterUserUseCase'
import type { IAuthService } from '@/domain/auth/interfaces/IAuthService'

class FakeAuthService implements IAuthService {
  login = jest.fn()
  register = jest.fn(async () => ({
    id: '1',
    name: 'New User',
    email: 'new@rig.io',
    role: 'engineer' as const,
  }))
}

describe('RegisterUserUseCase', () => {
  it('requires mandatory fields', async () => {
    const useCase = new RegisterUserUseCase(new FakeAuthService())

    await expect(
      useCase.execute({
        name: '',
        email: '',
        password: '',
        role: 'engineer',
      }),
    ).rejects.toThrow('All fields are required')
  })

  it('calls auth service', async () => {
    const service = new FakeAuthService()
    const useCase = new RegisterUserUseCase(service)

    const user = await useCase.execute({
      name: 'Ops',
      email: 'ops@rig.io',
      password: 'secret',
      role: 'engineer',
    })

    expect(user).toEqual({
      id: '1',
      name: 'New User',
      email: 'new@rig.io',
      role: 'engineer',
    })
  })
})

