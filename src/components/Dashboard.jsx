import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  MoreHorizontal,
  Plus,
  TrendingUp,
} from 'lucide-react'
import { TaskCard } from './TaskCard.jsx'

const sampleData = {
  stocks: [
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: '$875.28', change: '+3.42%', positive: true, color: 'bg-emerald-100 text-emerald-700', initials: 'N' },
    { symbol: 'AAPL', name: 'Apple Inc.', price: '$189.84', change: '+1.28%', positive: true, color: 'bg-slate-100 text-slate-700', initials: 'A' },
    { symbol: 'TSLA', name: 'Tesla, Inc.', price: '$172.63', change: '-0.86%', positive: false, color: 'bg-rose-100 text-rose-700', initials: 'T' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$425.22', change: '+0.64%', positive: true, color: 'bg-sky-100 text-sky-700', initials: 'M' },
  ],
  tasks: [
    { id: 1, title: 'Review monthly portfolio allocation', description: 'Check your asset mix and rebalance if any category is outside its target.', priority: 'High', status: 'In progress', dueDate: 'Today' },
    { id: 2, title: 'Add dividend payment to tracker', description: 'Record the latest quarterly dividend from your investment account.', priority: 'Medium', status: 'To do', dueDate: 'Tomorrow' },
    { id: 3, title: 'Research clean energy ETFs', description: 'Compare expense ratios and 1-year performance for your watchlist.', priority: 'Low', status: 'To do', dueDate: 'Jun 28' },
  ],
}

const activities = [
  { title: 'Bought 8 shares of NVDA', detail: 'Today, 10:42 AM', amount: '-$7,002.24', icon: ArrowDownRight, style: 'bg-violet-50 text-violet-600' },
  { title: 'Dividend received · AAPL', detail: 'Yesterday, 9:15 AM', amount: '+$24.80', icon: CircleDollarSign, style: 'bg-emerald-50 text-emerald-600' },
  { title: 'Sold 3 shares of TSLA', detail: 'Nov 24, 2026', amount: '+$517.89', icon: ArrowUpRight, style: 'bg-amber-50 text-amber-600' },
]

const chartPoints = '0,130 36,116 72,121 108,88 144,96 180,74 216,85 252,54 288,66 324,38 360,48 396,21 432,30 468,12'
const chartArea = `0,148 ${chartPoints} 468,148`

function StatCard({ title, value, change, changeLabel, icon: Icon, accent }) {
  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] sm:p-5">
      <div className="flex items-start justify-between">
        <div className={`flex size-10 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={19} />
        </div>
        <button aria-label={`More ${title} options`} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100" type="button">
          <MoreHorizontal size={18} />
        </button>
      </div>
      <p className="mt-4 text-[13px] font-medium text-slate-500">{title}</p>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p className="text-[25px] font-semibold tracking-tight text-slate-900">{value}</p>
        <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${change.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
          {change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
      </div>
      <p className="mt-1 text-[11px] text-slate-400">{changeLabel}</p>
    </article>
  )
}

export function Dashboard({ activeNav, searchQuery }) {
  const [dashboardData, setDashboardData] = useState(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setDashboardData(sampleData), 0)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredStocks = useMemo(() => {
    if (!dashboardData) return []
    const query = searchQuery.trim().toLowerCase()
    if (!query) return dashboardData.stocks
    return dashboardData.stocks.filter(
      (stock) => stock.symbol.toLowerCase().includes(query) || stock.name.toLowerCase().includes(query),
    )
  }, [dashboardData, searchQuery])

  function cycleTaskStatus(taskId) {
    const statusOrder = ['To do', 'In progress', 'Done']
    setDashboardData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => {
        if (task.id !== taskId) return task
        const nextStatus = statusOrder[(statusOrder.indexOf(task.status) + 1) % statusOrder.length]
        return { ...task, status: nextStatus }
      }),
    }))
  }

  const isDashboard = activeNav === 'Dashboard'

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Workspace</span><span>/</span><span className="text-slate-600">{activeNav}</span>
          </div>
          <h1 className="text-[26px] font-semibold tracking-tight text-slate-900 sm:text-[30px]">
            {isDashboard ? 'Good morning, Jordan' : activeNav}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isDashboard ? 'Here’s what’s happening with your investments today.' : `Your ${activeNav.toLowerCase()} overview at a glance.`}
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-[#14243a] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#203550]" type="button">
          <CalendarDays size={15} /> Nov 2026 <span className="text-slate-400">⌄</span>
        </button>
      </div>

      <section aria-label="Portfolio summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total investment" value="$48,250.00" change="+8.2%" changeLabel="vs. last month" icon={BriefcaseBusiness} accent="bg-blue-50 text-blue-600" />
        <StatCard title="Current portfolio value" value="$56,840.32" change="+12.6%" changeLabel="vs. last month" icon={TrendingUp} accent="bg-emerald-50 text-emerald-600" />
        <StatCard title="Total profit / loss" value="+$8,590.32" change="+17.8%" changeLabel="all time returns" icon={CircleDollarSign} accent="bg-violet-50 text-violet-600" />
      </section>

      <section aria-label="Portfolio performance and market overview" className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
        <article className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">Portfolio performance</p>
              <p className="mt-1 text-xs text-slate-400">Your portfolio value over time</p>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-slate-50 p-1">
              {['1W', '1M', '3M', '1Y', 'ALL'].map((period, index) => (
                <button className={`rounded-md px-2.5 py-1.5 text-[10px] font-semibold transition ${index === 2 ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`} key={period} type="button">
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 flex items-end gap-2">
            <span className="text-[26px] font-semibold tracking-tight text-slate-900">$56,840.32</span>
            <span className="mb-1 inline-flex items-center text-xs font-semibold text-emerald-600"><ArrowUpRight size={14} /> 12.6%</span>
          </div>
          <div className="mt-4 w-full overflow-hidden">
            <svg aria-label="Portfolio performance chart showing an upward trend over the last six months" className="h-[178px] w-full overflow-visible" preserveAspectRatio="none" role="img" viewBox="0 0 468 160">
              <defs>
                <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity=".16" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[28, 68, 108, 148].map((y) => <line key={y} stroke="#eef1f4" strokeDasharray="3 5" x1="0" x2="468" y1={y} y2={y} />)}
              <polygon fill="url(#chartFill)" points={chartArea} />
              <polyline fill="none" points={chartPoints} stroke="#10b981" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <circle cx="468" cy="12" fill="#10b981" r="4" stroke="white" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400">
            <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">Market overview</h2>
              <p className="mt-1 text-xs text-slate-400">Live market snapshot</p>
            </div>
            <button aria-label="More market overview options" className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100" type="button"><MoreHorizontal size={18} /></button>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {[
              { name: 'S&P 500', symbol: 'SPX', value: '5,321.41', change: '+0.82%', positive: true },
              { name: 'NASDAQ', symbol: 'IXIC', value: '16,920.58', change: '+1.15%', positive: true },
              { name: 'DOW JONES', symbol: 'DJI', value: '39,127.80', change: '-0.24%', positive: false },
            ].map((index) => (
              <div className="flex items-center justify-between py-3.5" key={index.symbol}>
                <div>
                  <p className="text-xs font-semibold text-slate-700">{index.name}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">{index.symbol}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold tabular-nums text-slate-800">{index.value}</p>
                  <p className={`mt-0.5 text-[10px] font-semibold ${index.positive ? 'text-emerald-600' : 'text-rose-600'}`}>{index.change}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-1 flex items-center justify-between rounded-xl bg-emerald-50/70 px-3.5 py-3">
            <div>
              <p className="text-[11px] font-semibold text-slate-700">Market sentiment</p>
              <p className="mt-0.5 text-[10px] text-slate-500">Investors are feeling optimistic</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">Bullish</span>
          </div>
        </article>
      </section>

      <section aria-label="Stocks and recent activity" className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
        <article className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">Your watchlist</h2>
              <p className="mt-1 text-xs text-slate-400">Keep an eye on your favorite stocks</p>
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50" type="button">
              <Plus size={15} /> <span className="hidden sm:inline">Add stock</span>
            </button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[430px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  <th className="pb-3 font-medium">Company</th><th className="pb-3 text-right font-medium">Price</th><th className="pb-3 text-right font-medium">24h change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStocks.map((stock) => (
                  <tr className="group" key={stock.symbol}>
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`flex size-8 items-center justify-center rounded-lg text-[11px] font-bold ${stock.color}`}>{stock.initials}</span>
                        <span><span className="block text-xs font-semibold text-slate-800">{stock.symbol}</span><span className="mt-0.5 block max-w-[150px] truncate text-[10px] text-slate-400">{stock.name}</span></span>
                      </div>
                    </td>
                    <td className="py-3 text-right text-xs font-semibold tabular-nums text-slate-700">{stock.price}</td>
                    <td className={`py-3 text-right text-xs font-semibold tabular-nums ${stock.positive ? 'text-emerald-600' : 'text-rose-600'}`}>{stock.change}</td>
                  </tr>
                ))}
                {filteredStocks.length === 0 && (
                  <tr><td className="py-8 text-center text-xs text-slate-400" colSpan="3">No stocks match “{searchQuery}”.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <button className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-emerald-700" type="button">
            View all stocks <ArrowRight size={14} />
          </button>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">Recent activity</h2>
              <p className="mt-1 text-xs text-slate-400">Your latest transactions</p>
            </div>
            <button aria-label="More recent activity options" className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100" type="button"><MoreHorizontal size={18} /></button>
          </div>
          <div className="mt-2 divide-y divide-slate-100">
            {activities.map(({ title, detail, amount, icon: Icon, style }) => (
              <div className="flex items-center gap-3 py-3.5" key={title}>
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${style}`}><Icon size={17} /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-700">{title}</p>
                  <p className="mt-1 text-[10px] text-slate-400">{detail}</p>
                </div>
                <span className={`shrink-0 text-xs font-semibold tabular-nums ${amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-700'}`}>{amount}</span>
              </div>
            ))}
          </div>
          <button className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-emerald-700" type="button">
            All transactions <ArrowRight size={14} />
          </button>
        </article>
      </section>

      <section aria-label="Investment tasks" className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Investment tasks</h2>
            <p className="mt-1 text-xs text-slate-400">Small steps to keep your finances on track</p>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50" type="button">
            <Plus size={15} /> Add task
          </button>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {dashboardData?.tasks.map((task) => (
            <TaskCard key={task.id} onStatusChange={cycleTaskStatus} task={task} />
          ))}
        </div>
      </section>

      <p className="mt-5 text-center text-[10px] text-slate-400">
        Sample market data for demonstration only. Not investment advice.
      </p>
    </div>
  )
}
