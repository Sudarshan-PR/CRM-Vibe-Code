import { useQuery } from '@tanstack/react-query';
import { fetchAppointmentImages } from '../api/appointment-images.api';

export function useAppointmentImages(appointmentId: string) {
    return useQuery({
        queryKey: ['appointment-images', appointmentId],
        queryFn: () => fetchAppointmentImages(appointmentId),
        enabled: Boolean(appointmentId),
    });
}