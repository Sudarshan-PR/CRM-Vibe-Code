import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateAppointment } from '../api/appointments.api';

export function useUpdateAppointment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, input }: { id: string; input: Parameters<typeof updateAppointment>[1] }) =>
            updateAppointment(id, input),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['appointments'] });
        },
    });
}
