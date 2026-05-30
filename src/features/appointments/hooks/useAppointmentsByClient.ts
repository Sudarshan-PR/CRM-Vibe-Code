import { useQuery } from '@tanstack/react-query';
import { fetchAppointmentsByClient } from '../api/appointments.api';

export function useAppointmentsByClient(clientId: string) {
    return useQuery({
        queryKey: ['appointments', 'client', clientId],
        queryFn: () => fetchAppointmentsByClient(clientId),
        enabled: Boolean(clientId),
    });
}