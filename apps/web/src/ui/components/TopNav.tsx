import { useAuth } from '@/ui/hooks/useAuth'

const TopNav = () => {
  const { session, logout } = useAuth()

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <p className="text-lg font-semibold text-slate-900">
          Oilfield Operations
        </p>
        <p className="text-sm text-slate-500">Collaboration Workspace</p>
      </div>
      <div className="flex items-center gap-4">
        {session.user ? (
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900">
              {session.user.name}
            </p>
            <p className="text-xs text-slate-500">{session.user.role}</p>
          </div>
        ) : null}
        <button
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default TopNav

