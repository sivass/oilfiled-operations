import { type FormEvent, useState } from 'react'
import { Navigate } from 'react-router-dom'

import { type AuthCredentials } from '@/domain/auth/entities/AuthCredentials'
import { useAppSelector } from '@/infrastructure/store/hooks'
import { selectIsAuthenticated } from '@/infrastructure/store/slices/userSessionSlice'
import { useAuth } from '@/ui/hooks/useAuth'

const initialForm: AuthCredentials = {
  email: '',
  password: '',
}

const LoginPage = () => {
  const [form, setForm] = useState(initialForm)
  const [formError, setFormError] = useState<string>()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const {
    login,
    session: { status },
  } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!form.email || !form.password) {
      setFormError('Email and password are required')
      return
    }
    setFormError(undefined)
    await login(form)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-slate-900">
          Oilfield Operations
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to collaborate with the field teams
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="email"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              placeholder="supervisor@rig.io"
              value={form.email}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="password"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              placeholder="••••••••"
              value={form.password}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, password: event.target.value }))
              }
            />
          </div>

          {formError ? (
            <p className="text-sm font-medium text-rose-600">{formError}</p>
          ) : null}

          {status === 'error' ? (
            <p className="text-sm font-medium text-rose-600">
              Unable to authenticate. Check your credentials.
            </p>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-lg bg-primary-500 py-2 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:opacity-60"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage

