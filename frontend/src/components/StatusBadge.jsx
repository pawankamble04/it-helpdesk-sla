const tone = { OPEN: 'bg-sky-50 text-sky-700 ring-sky-200', IN_PROGRESS: 'bg-amber-50 text-amber-700 ring-amber-200', RESOLVED: 'bg-emerald-50 text-emerald-700 ring-emerald-200', CLOSED: 'bg-slate-100 text-slate-700 ring-slate-200', HIGH: 'bg-rose-50 text-rose-700 ring-rose-200', CRITICAL: 'bg-red-50 text-red-700 ring-red-200', MEDIUM: 'bg-amber-50 text-amber-700 ring-amber-200', LOW: 'bg-emerald-50 text-emerald-700 ring-emerald-200' }

export default function StatusBadge({ value }) {
  const label = value ? value.replaceAll('_', ' ') : 'Not set'
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tone[value] || 'bg-slate-100 text-slate-600 ring-slate-200'}`}>{label}</span>
}
