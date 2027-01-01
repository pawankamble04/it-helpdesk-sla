export default function StatCard({ label, value, detail, accent = 'brand' }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{label}</p><span className={`h-2.5 w-2.5 rounded-full ${accent === 'rose' ? 'bg-rose-500' : accent === 'amber' ? 'bg-amber-500' : 'bg-brand-700'}`} /></div><p className="mt-3 text-3xl font-bold tracking-tight text-ink">{value}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></div>
}
