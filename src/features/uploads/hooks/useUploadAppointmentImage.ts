import { useMutation, useQueryClient } from '@tanstack/react-query';
import { uploadAppointmentImage } from '../api/appointment-images.api';

export function useUploadAppointmentImage(appointmentId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (file: File) => uploadAppointmentImage({ appointmentId, file }),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['appointment-images', appointmentId] });
        },
    });
}