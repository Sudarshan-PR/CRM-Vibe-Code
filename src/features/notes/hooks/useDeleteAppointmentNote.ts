import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAppointmentNote } from '../api/appointment-notes.api';

export function useDeleteAppointmentNote(appointmentId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAppointmentNote,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['appointment-notes', appointmentId] });
        },
    });
}