import { useQuery } from '@tanstack/react-query';
import { fetchAppointmentDetail } from '../api/appointments.api';

export function useAppointment(id: string) {
    return useQuery({
        queryKey: ['appointments', id],
        queryFn: () => fetchAppointmentDetail(id),
        enabled: Boolean(id),
    });
}