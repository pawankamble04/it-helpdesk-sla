import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './layouts/AppShell'
import DashboardPage from './pages/DashboardPage'
import TicketCreatePage from './pages/TicketCreatePage'
import TicketDetailPage from './pages/TicketDetailPage'

export default function AppNew() {
  return <BrowserRouter><Routes><Route element={<AppShell />}><Route index element={<DashboardPage />} /><Route path="tickets/new" element={<TicketCreatePage />} /><Route path="tickets/:id" element={<TicketDetailPage />} /><Route path="*" element={<Navigate replace to="/" />} /></Route></Routes></BrowserRouter>
}
