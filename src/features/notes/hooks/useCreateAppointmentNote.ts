import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createAppointmentNote } from '../api/appointment-notes.api';

export function useCreateAppointmentNote() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createAppointmentNote,
        onSuccess: async (_data, variables) => {
            await queryClient.invalidateQueries({ queryKey: ['appointment-notes', variables.appointment_id] });
        },
    });
}
