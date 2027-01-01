import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

function formatDate(value) { return value ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : 'Not set' }

export default function TicketTable({ tickets }) {
  if (!tickets.length) return <div className="empty-state">No tickets match the current filters.</div>
  return <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="min-w-full divide-y divide-slate-200 text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Ticket</th><th className="px-4 py-3">Requester</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Priority</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Deadline</th></tr></thead><tbody className="divide-y divide-slate-100 bg-white">{tickets.map((ticket) => <tr key={ticket.ticketId} className="transition hover:bg-slate-50"><td className="whitespace-nowrap px-4 py-4 font-semibold"><Link className="text-brand-700 hover:text-brand-900" to={`/tickets/${ticket.ticketId}`}>#{ticket.ticketId}</Link><p className="mt-1 text-xs font-normal text-slate-400">{ticket.ticketNumber || 'No reference'}</p></td><td className="px-4 py-4 text-slate-700">{ticket.requesterEmail}</td><td className="px-4 py-4 text-slate-700">{ticket.issueCategory}</td><td className="px-4 py-4"><StatusBadge value={ticket.priority} /></td><td className="px-4 py-4"><StatusBadge value={ticket.resolutionStatus} /></td><td className="whitespace-nowrap px-4 py-4 text-slate-600">{formatDate(ticket.resolutionDeadline)}</td></tr>)}</tbody></table></div>
}
