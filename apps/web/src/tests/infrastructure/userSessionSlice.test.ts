import userSessionReducer, {
  loginUser,
  logout,
} from '@/infrastructure/store/slices/userSessionSlice'

describe('user session slice', () => {
  it('logs in user on fulfilled action', () => {
    const result = userSessionReducer(
      undefined,
      loginUser.fulfilled(
        {
          token: 'abc',
          user: {
            id: '1',
            name: 'Tester',
            email: 'tester@example.com',
            role: 'engineer',
          },
        },
        'request-id',
        { email: 'tester@example.com', password: 'secret' },
      ),
    )

    expect(result.status).toBe('authenticated')
    expect(result.token).toBe('abc')
  })

  it('clears state on logout', () => {
    const initial = {
      token: 'abc',
      user: {
        id: '1',
        name: 'Tester',
        email: 'tester@example.com',
        role: 'engineer' as const,
      },
      status: 'authenticated' as const,
    }

    expect(userSessionReducer(initial, logout()).token).toBeNull()
  })
})

