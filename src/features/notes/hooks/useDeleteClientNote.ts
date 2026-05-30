import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteClientNote } from '../api/client-notes.api';

export function useDeleteClientNote(clientId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteClientNote,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['client-notes', clientId] });
        },
    });
}