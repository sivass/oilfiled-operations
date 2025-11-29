import { Link } from 'react-router-dom'

import TopNav from '@/ui/components/TopNav'
import SummaryCard from '@/ui/components/SummaryCard'
import WellStatusChart from '@/ui/components/WellStatusChart'
import { useAnalytics } from '@/ui/hooks/useAnalytics'



const DashboardPage = () => {
  const { data, summary, status, error, refresh } = useAnalytics()
  const chartData = data?.toChartSeries() ?? []

  return (
    <div className="min-h-screen bg-slate-50">
      <TopNav />

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-500">
              Dashboard
            </p>
            <h2 className="text-3xl font-semibold text-slate-900">
              Field Performance Overview
            </h2>
            <p className="text-sm text-slate-500">
              Last synced {data?.lastUpdated ?? 'recently'}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
              onClick={refresh}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Refreshing…' : 'Refresh data'}
            </button>
            <Link
              to="/dashboard/register"
              className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600"
            >
              Register account
            </Link>
          </div>
        </section>

        {error ? (
          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        ) : null}

        <section className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            title="Total wells"
            value={summary?.totalWells ?? '—'}
            helper="Across monitored basins"
          />
          <SummaryCard
            title="Uptime"
            value={
              typeof summary?.uptimePercentage === 'number'
                ? `${summary.uptimePercentage}%`
                : '—'
            }
            helper="Active wells vs downtime"
          />
          <SummaryCard
            title="Offline wells"
            value={summary?.offlineWells ?? '—'}
            helper="Requires field action"
          />
        </section>

        <section>
          <WellStatusChart data={chartData} />
        </section>
      </main>
    </div>
  )
}

export default DashboardPage

