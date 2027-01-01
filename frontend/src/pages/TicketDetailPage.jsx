import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TicketForm from '../components/TicketForm'
import StatusBadge from '../components/StatusBadge'
import api, { getApiError } from '../services/api'

export default function TicketDetailPage() {
  const { id } = useParams(); const navigate = useNavigate(); const [ticket, setTicket] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [busy, setBusy] = useState(false)
  useEffect(() => { let active = true; api.get(`/tickets/${id}`).then((response) => active && setTicket(response.data)).catch((requestError) => active && setError(getApiError(requestError, 'Could not load ticket.'))).finally(() => active && setLoading(false)); return () => { active = false } }, [id])
  const save = async (values) => { setBusy(true); setError(''); try { const response = await api.put(`/tickets/${id}`, values); setTicket(response.data) } catch (requestError) { setError(getApiError(requestError, 'Could not update ticket.')) } finally { setBusy(false) } }
  const remove = async () => { if (!window.confirm('Delete this ticket?')) return; setBusy(true); try { await api.delete(`/tickets/${id}`); navigate('/') } catch (requestError) { setError(getApiError(requestError, 'Could not delete ticket.')); setBusy(false) } }
  if (loading) return <p className="empty-state">Loading ticket…</p>
  if (error && !ticket) return <div className="empty-state text-rose-700">{error}</div>
  return <section className="mx-auto max-w-3xl"><Link className="back-link" to="/">← Back to queue</Link><div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><p className="eyebrow">Ticket #{ticket.ticketId}</p><h2 className="page-title mt-2">Manage ticket</h2><p className="mt-1 text-sm text-slate-500">{ticket.assignedAgent ? `Assigned to ${ticket.assignedAgent.name} (${ticket.assignedAgent.email})` : 'No agent assigned by the backend'}</p></div><div className="flex gap-2"><StatusBadge value={ticket.priority} /><StatusBadge value={ticket.resolutionStatus} /></div></div>{error && <p className="mt-5 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}<div className="mt-8"><TicketForm initialValue={ticket} onSubmit={save} submitLabel="Save changes" busy={busy} /></div><div className="mt-8 border-t border-slate-200 pt-6"><button className="text-sm font-semibold text-rose-700 hover:text-rose-900" disabled={busy} onClick={remove}>Delete ticket</button></div></div></section>
}
