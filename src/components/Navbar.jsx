import { Bell, ChevronDown, Menu, Search } from 'lucide-react'

export function Navbar({ onSearch, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-9">
      <button
        aria-label="Open navigation menu"
        className="icon-button lg:hidden"
        onClick={onMenuClick}
        type="button"
      >
        <Menu size={20} />
      </button>
      <label className="search-field flex min-w-0 max-w-[480px] flex-1 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 transition focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
        <Search className="shrink-0 text-slate-400" size={18} />
        <input
          aria-label="Search stocks"
          className="w-full min-w-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search stocks..."
          type="search"
        />
        <kbd className="hidden shrink-0 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline">
          ⌘ K
        </kbd>
      </label>

      <div className="ml-auto flex items-center gap-2 sm:gap-4">
        <button aria-label="Notifications" className="icon-button relative" type="button">
          <Bell size={19} />
          <span className="absolute right-[9px] top-[8px] size-2 rounded-full border-2 border-white bg-rose-500" />
        </button>
        <div className="hidden h-8 w-px bg-slate-200 sm:block" />
        <button className="flex items-center gap-2.5 rounded-xl p-1.5 text-left transition hover:bg-slate-50" type="button">
          <span className="flex size-9 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
            JD
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-5 text-slate-800">Jordan Davis</span>
            <span className="block text-xs leading-4 text-slate-500">Personal account</span>
          </span>
          <ChevronDown className="hidden text-slate-400 sm:block" size={15} />
        </button>
      </div>
    </header>
  )
}
