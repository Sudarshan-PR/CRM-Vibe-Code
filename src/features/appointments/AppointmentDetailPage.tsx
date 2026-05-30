import { Link, useParams } from 'react-router-dom';
import { format } from 'date-fns';
import { useAppointment } from './hooks/useAppointment';
import { AppointmentNotesPanel } from '@/features/notes/components/AppointmentNotesPanel';
import { ImageUploader } from '@/features/uploads/components/ImageUploader';
import { ImageGallery } from '@/features/uploads/components/ImageGallery';

function formatDateTime(value: string) {
    return format(new Date(value), 'MMM d, yyyy h:mm a');
}

export function AppointmentDetailPage() {
    const { id } = useParams();
    const appointmentQuery = useAppointment(id ?? '');

    if (!id) {
        return <div className="p-6">Missing appointment id.</div>;
    }

    if (appointmentQuery.isLoading) {
        return <div className="p-6">Loading appointment...</div>;
    }

    if (appointmentQuery.error) {
        return <div className="p-6 text-red-600">Failed to load appointment.</div>;
    }

    const appointment = appointmentQuery.data;

    if (!appointment) {
        return <div className="p-6">Appointment not found.</div>;
    }

    return (
        <div className="space-y-6 p-6">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <div className="text-sm text-black/50">Appointment Detail</div>
                    <h1 className="text-2xl font-semibold">{formatDateTime(appointment.start_time)}</h1>
                    <div className="mt-2 text-sm text-black/70">
                        {appointment.client ? (
                            <span>Client: {appointment.client.name}</span>
                        ) : (
                            <span>Client: {appointment.client_id}</span>
                        )}
                        {' • '}
                        {appointment.artist ? (
                            <span>Artist: {appointment.artist.name}</span>
                        ) : (
                            <span>Artist: {appointment.artist_id}</span>
                        )}
                    </div>
                </div>

                <Link
                    to="/appointments"
                    className="rounded-xl border border-black/10 px-4 py-2 text-sm"
                >
                    Back to Appointments
                </Link>
            </div>

            <div className="grid gap-4 rounded-2xl border border-black/10 bg-white p-4 md:grid-cols-2">
                <div>
                    <div className="text-sm text-black/50">Start Time</div>
                    <div className="font-medium">{formatDateTime(appointment.start_time)}</div>
                </div>
                <div>
                    <div className="text-sm text-black/50">End Time</div>
                    <div className="font-medium">{formatDateTime(appointment.end_time)}</div>
                </div>
                <div>
                    <div className="text-sm text-black/50">Duration</div>
                    <div className="font-medium">{appointment.duration_minutes} minutes</div>
                </div>
                <div>
                    <div className="text-sm text-black/50">Status</div>
                    <div className="font-medium capitalize">{appointment.status}</div>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <AppointmentNotesPanel appointmentId={appointment.id} />
                <ImageUploader appointmentId={appointment.id} />
            </div>

            <ImageGallery appointmentId={appointment.id} />
        </div>
    );
}