import { ArrowUpRight, CalendarDays, CircleCheck, CircleDashed, Clock3 } from 'lucide-react'

const statusOrder = ['To do', 'In progress', 'Done']

const statusStyles = {
  'To do': 'bg-slate-100 text-slate-600',
  'In progress': 'bg-amber-50 text-amber-700',
  Done: 'bg-emerald-50 text-emerald-700',
}

const priorityStyles = {
  High: 'bg-rose-50 text-rose-700',
  Medium: 'bg-amber-50 text-amber-700',
  Low: 'bg-slate-100 text-slate-600',
}

export function TaskCard({ task, onStatusChange }) {
  const nextStatus = statusOrder[(statusOrder.indexOf(task.status) + 1) % statusOrder.length]

  return (
    <article className="rounded-xl border border-slate-100 bg-white p-4 transition hover:border-slate-200 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold leading-5 text-slate-800">{task.title}</h3>
          <p className="mt-1 line-clamp-2 text-xs leading-[1.55] text-slate-500">{task.description}</p>
        </div>
        <button
          aria-label={`Set ${task.title} status to ${nextStatus}`}
          className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-emerald-700"
          onClick={() => onStatusChange(task.id)}
          title={`Next status: ${nextStatus}`}
          type="button"
        >
          <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${priorityStyles[task.priority]}`}>
            {task.priority} priority
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold ${statusStyles[task.status]}`}>
            {task.status === 'Done' ? <CircleCheck size={12} /> : task.status === 'In progress' ? <Clock3 size={12} /> : <CircleDashed size={12} />}
            {task.status}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400">
          <CalendarDays size={12} /> {task.dueDate}
        </span>
      </div>
    </article>
  )
}
