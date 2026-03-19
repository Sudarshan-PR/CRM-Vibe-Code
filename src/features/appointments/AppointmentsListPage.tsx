import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Loading } from '@/components/ui/Loading';
import { formatDateTime } from '@/lib/dates';
import { useAppointments } from './hooks/useAppointments';

export function AppointmentsListPage() {
    const { data, isLoading, error } = useAppointments();

    if (isLoading) return <Loading />;
    if (error) return <div className="text-sm text-red-600">Failed to load appointments.</div>;

    return (
        <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">Appointments</h2>
                <Link
                    to="/appointments/new"
                    className="inline-flex items-center gap-2 rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white shadow-soft transition hover:opacity-90"
                >
                    <Plus size={16} />
                    Add Appointment
                </Link>
            </div>

            {data?.length ? (
                <div className="mt-4 divide-y divide-black/10">
                    {data.map((appt) => (
                        <div key={appt.id} className="py-3">
                            <div className="font-medium">
                                {formatDateTime(appt.start_time)} → {formatDateTime(appt.end_time)}
                            </div>
                            <div className="text-sm text-black/60">
                                Status: {appt.status} • Duration: {appt.duration_minutes} min
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="mt-4">
                    <EmptyState title="No appointments yet" description="Create an appointment to get started." />
                </div>
            )}
        </Card>
    );
}