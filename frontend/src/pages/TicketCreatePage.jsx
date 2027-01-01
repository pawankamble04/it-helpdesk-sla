import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TicketForm from '../components/TicketForm'
import { useTickets } from '../hooks/useTickets'
import { getApiError } from '../services/api'

export default function TicketCreatePage() {
  const navigate = useNavigate(); const { createTicket } = useTickets(); const [error, setError] = useState(''); const [busy, setBusy] = useState(false)
  const submit = async (ticket) => { setBusy(true); setError(''); try { const created = await createTicket(ticket); navigate(`/tickets/${created.ticketId}`) } catch (requestError) { setError(getApiError(requestError, 'Could not create ticket.')) } finally { setBusy(false) } }
  return <section className="mx-auto max-w-3xl"><Link className="back-link" to="/">← Back to queue</Link><div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><p className="eyebrow">Ticket intake</p><h2 className="page-title mt-2">Create a support ticket</h2><p className="mb-8 mt-2 text-slate-500">This form sends a real <code>POST /api/tickets</code> request.</p>{error && <p className="mb-5 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}<TicketForm onSubmit={submit} submitLabel="Create ticket" busy={busy} /></div></section>
}
