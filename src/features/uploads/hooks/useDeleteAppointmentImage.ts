import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAppointmentImage } from '../api/appointment-images.api';
import type { AppointmentImage } from '@/types/models';

export function useDeleteAppointmentImage(appointmentId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (image: AppointmentImage) => deleteAppointmentImage(image),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['appointment-images', appointmentId] });
        },
    });
}