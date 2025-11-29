import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { fireEvent, render, screen } from '@testing-library/react'

import LoginPage from '@/ui/pages/LoginPage'
import analyticsReducer from '@/infrastructure/store/slices/analyticsSlice'
import userSessionReducer from '@/infrastructure/store/slices/userSessionSlice'

const mockLogin = jest.fn()

jest.mock('@/ui/hooks/useAuth', () => ({
  useAuth: () => ({
    login: mockLogin,
    logout: jest.fn(),
    session: { status: 'idle', token: null, user: null },
  }),
}))

const renderPage = () => {
  const store = configureStore({
    reducer: {
      analytics: analyticsReducer,
      userSession: userSessionReducer,
    },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </Provider>,
  )
}

describe('LoginPage', () => {
  it('validates required fields', async () => {
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    expect(
      await screen.findByText(/email and password are required/i),
    ).toBeInTheDocument()
  })

  it('submits credentials', () => {
    renderPage()

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'lead@rig.io' },
    })
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'secret' },
    })
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }))

    expect(mockLogin).toHaveBeenCalledWith({
      email: 'lead@rig.io',
      password: 'secret',
    })
  })
})

