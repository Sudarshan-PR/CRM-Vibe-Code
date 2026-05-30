import { useNavigate } from 'react-router-dom';
import { useAppointments } from './hooks/useAppointments';
import { CalendarView } from './components/CalendarView';

export function AppointmentsCalendarPage() {
    const navigate = useNavigate();
    const { data, isLoading, error } = useAppointments();

    if (isLoading) {
        return <div className="p-6">Loading calendar...</div>;
    }

    if (error) {
        return <div className="p-6 text-red-600">Failed to load appointments.</div>;
    }

    return (
        <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Calendar</h1>
            </div>

            <CalendarView
                appointments={data ?? []}
                onAppointmentClick={(appointment) => navigate(`/appointments/${appointment.id}`)}
            />
        </div>
    );
}