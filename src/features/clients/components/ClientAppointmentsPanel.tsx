import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { useAppointmentsByClient } from '@/features/appointments/hooks/useAppointmentsByClient';

type Props = {
    clientId: string;
};

function formatDateTime(value: string) {
    return format(new Date(value), 'MMM d, yyyy h:mm a');
}

export function ClientAppointmentsPanel({ clientId }: Props) {
    const appointmentsQuery = useAppointmentsByClient(clientId);

    return (
        <section className="rounded-2xl border border-black/10 bg-white p-4">
            <h2 className="text-lg font-semibold">Appointments</h2>

            <div className="mt-4 space-y-3">
                {appointmentsQuery.data?.length ? (
                    appointmentsQuery.data.map((appointment) => (
                        <Link
                            key={appointment.id}
                            to={`/appointments/${appointment.id}`}
                            className="block rounded-xl border border-black/10 p-3 transition hover:bg-black/5"
                        >
                            <div className="font-medium">{formatDateTime(appointment.start_time)}</div>
                            <div className="text-sm text-black/60">
                                {appointment.duration_minutes} min • {appointment.status}
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="text-sm text-black/50">No appointments for this client yet.</div>
                )}
            </div>
        </section>
    );
}