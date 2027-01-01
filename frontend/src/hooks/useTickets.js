import { useCallback, useEffect, useState } from 'react'
import api, { getApiError } from '../services/api'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    setLoading(true); setError('')
    try { const response = await api.get('/tickets'); setTickets(response.data) }
    catch (requestError) { setError(getApiError(requestError, 'Could not load tickets.')) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { reload() }, [reload])

  const createTicket = async (ticket) => { const response = await api.post('/tickets', ticket); setTickets((current) => [...current, response.data]); return response.data }
  const updateTicket = async (id, ticket) => { const response = await api.put(`/tickets/${id}`, ticket); setTickets((current) => current.map((item) => item.ticketId === id ? response.data : item)); return response.data }
  const deleteTicket = async (id) => { await api.delete(`/tickets/${id}`); setTickets((current) => current.filter((item) => item.ticketId !== id)) }

  return { tickets, loading, error, reload, createTicket, updateTicket, deleteTicket }
}
