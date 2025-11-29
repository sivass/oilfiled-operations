import type { ReactNode } from 'react'

interface SummaryCardProps {
  title: string
  value: string | number
  helper?: string
  icon?: ReactNode
}

const SummaryCard = ({ title, value, helper, icon }: SummaryCardProps) => (
  <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      {icon}
    </div>
    <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    {helper ? (
      <p className="mt-1 text-xs font-medium text-emerald-600">{helper}</p>
    ) : null}
  </div>
)

export default SummaryCard

