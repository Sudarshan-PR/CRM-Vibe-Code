import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './app/layout/AppLayout';
import { LoginPage } from './features/auth/components/LoginPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { ClientsListPage } from './features/clients/ClientsListPage';
import { ClientDetailPage } from './features/clients/ClientDetailPage';
import { ArtistsListPage } from './features/artists/ArtistsListPage';
import { AppointmentsListPage } from './features/appointments/AppointmentsListPage';
import { AppointmentsCalendarPage } from './features/appointments/AppointmentsCalendarPage';
import { AppointmentDetailPage } from './features/appointments/AppointmentDetailPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/clients" element={<ClientsListPage />} />
        <Route path="/clients/:id" element={<ClientDetailPage />} />
        <Route path="/artists" element={<ArtistsListPage />} />
        <Route path="/appointments" element={<AppointmentsListPage />} />
        <Route path="/calendar" element={<AppointmentsCalendarPage />} />
        <Route path="/appointments/:id" element={<AppointmentDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
