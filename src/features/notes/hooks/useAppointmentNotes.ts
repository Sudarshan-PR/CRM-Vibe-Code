import { useQuery } from '@tanstack/react-query';
import { fetchAppointmentNotes } from '../api/appointment-notes.api';

export function useAppointmentNotes(appointmentId: string) {
    return useQuery({
        queryKey: ['appointment-notes', appointmentId],
        queryFn: () => fetchAppointmentNotes(appointmentId),
        enabled: Boolean(appointmentId),
    });
}