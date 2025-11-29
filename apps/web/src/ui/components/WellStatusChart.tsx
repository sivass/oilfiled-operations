import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface WellStatusChartProps {
  data: { name: string; value: number }[]
}

const WellStatusChart = ({ data }: WellStatusChartProps) => (
  <div className="h-80 w-full rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
    <div className="mb-4">
      <p className="text-lg font-semibold text-slate-900">Well Status</p>
      <p className="text-sm text-slate-500">
        Overview of active, maintenance, and offline wells
      </p>
    </div>

    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey="name" tickLine={false} axisLine={false} />
        <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
        <Tooltip
          cursor={{ fill: '#f1f5f9' }}
          contentStyle={{
            borderRadius: 12,
            border: '1px solid #e2e8f0',
          }}
        />
        <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#1976d2" />
      </BarChart>
    </ResponsiveContainer>
  </div>
)

export default WellStatusChart

