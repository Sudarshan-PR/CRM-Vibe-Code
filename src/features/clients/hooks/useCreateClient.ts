import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '../api/mutations';
import type { ClientFormValues } from '../schemas/client.schema';

export function useCreateClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: ClientFormValues) => createClient(input),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['clients'] });
        },
    });
}