import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createClientNote } from '../api/client-notes.api';

export function useCreateClientNote() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createClientNote,
        onSuccess: async (_data, variables) => {
            await queryClient.invalidateQueries({ queryKey: ['client-notes', variables.client_id] });
        },
    });
}