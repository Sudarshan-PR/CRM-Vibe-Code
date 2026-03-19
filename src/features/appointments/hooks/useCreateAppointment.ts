import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createAppointment } from '../api/appointments.api';

export function useCreateAppointment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createAppointment,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['appointments'] });
        },
    });
}