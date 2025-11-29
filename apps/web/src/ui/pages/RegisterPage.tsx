import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import type { RegisterUserPayload } from '@/domain/auth/entities/AuthCredentials'
import TopNav from '@/ui/components/TopNav'
import { useRegisterUser } from '@/ui/hooks/useRegisterUser'

const initialForm: RegisterUserPayload = {
  name: '',
  email: '',
  password: '',
  role: 'engineer',
}

const RegisterPage = () => {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState<string>()
  const navigate = useNavigate()
  const { status, register } = useRegisterUser()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    setError(undefined)
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register user')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <TopNav />

      <main className="mx-auto max-w-3xl px-6 py-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            Register a collaborator
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Invite a supervisor, engineer, or operator to collaborate securely.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-slate-700">Name</label>
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">
                Role
              </label>
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                value={form.role}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, role: event.target.value }))
                }
              >
                <option value="engineer">Engineer</option>
                <option value="supervisor">Supervisor</option>
                <option value="operator">Operator</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">
                Temporary password
              </label>
              <input
                type="password"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                value={form.password}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    password: event.target.value,
                  }))
                }
              />
            </div>

            {error ? (
              <p className="text-sm font-medium text-rose-600">{error}</p>
            ) : null}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:opacity-60"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Creating account…' : 'Create account'}
              </button>
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
                onClick={() => navigate('/dashboard')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default RegisterPage

