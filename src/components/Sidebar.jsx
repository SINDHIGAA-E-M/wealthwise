import {
  Activity,
  BarChart3,
  BriefcaseBusiness,
  CheckSquare,
  ChevronLeft,
  LayoutDashboard,
  Settings,
  Star,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react'

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Portfolio', icon: BriefcaseBusiness },
  { label: 'Stocks', icon: TrendingUp },
  { label: 'Watchlist', icon: Star },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Tasks', icon: CheckSquare, badge: '3' },
]

export function Sidebar({ activeNav, isOpen, onNavigate, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={onClose}
          type="button"
        />
      )}
      <aside
        className={`sidebar-panel fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col bg-[#101b2d] px-4 pb-5 pt-5 text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-12 items-center justify-between px-2">
          <a className="flex items-center gap-3" href="#dashboard" onClick={() => onNavigate('Dashboard')}>
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-400 text-[#102119]">
              <Wallet size={20} strokeWidth={2.5} />
            </span>
            <span>
              <span className="block text-[17px] font-bold tracking-tight">WealthWise</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.17em] text-slate-400">Personal finance</span>
            </span>
          </a>
          <button aria-label="Close navigation menu" className="icon-button-dark lg:hidden" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        <div className="mt-10 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Workspace
        </div>
        <nav aria-label="Main navigation" className="mt-3 space-y-1">
          {navigation.map(({ label, icon: Icon, badge }) => {
            const isActive = activeNav === label
            return (
              <button
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition ${
                  isActive
                    ? 'bg-emerald-400 text-[#102119] shadow-sm shadow-black/10'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
                key={label}
                onClick={() => onNavigate(label)}
                type="button"
              >
                <Icon size={18} strokeWidth={isActive ? 2.4 : 1.8} />
                <span className="flex-1">{label}</span>
                {badge && (
                  <span className={`rounded-md px-1.5 py-0.5 text-[10px] ${isActive ? 'bg-black/10 text-[#102119]' : 'bg-white/10 text-slate-300'}`}>
                    {badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Preferences
        </div>
        <nav aria-label="Preferences" className="mt-3">
          <button
            aria-current={activeNav === 'Settings' ? 'page' : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition ${
              activeNav === 'Settings' ? 'bg-emerald-400 text-[#102119]' : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
            onClick={() => onNavigate('Settings')}
            type="button"
          >
            <Settings size={18} strokeWidth={1.8} />
            Settings
          </button>
        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
            <Activity size={18} />
          </div>
          <p className="text-sm font-semibold text-white">Markets are moving</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">Your portfolio is up 2.4% this week.</p>
          <div className="mt-3 flex items-center gap-1 text-xs font-medium text-emerald-300">
            View insights <ChevronLeft className="rotate-180" size={14} />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between px-2 text-[10px] text-slate-500">
          <span>WealthWise v1.0</span>
          <span>© 2026</span>
        </div>
      </aside>
    </>
  )
}
