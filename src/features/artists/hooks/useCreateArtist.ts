import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createArtist } from '../api/mutations';
import type { ArtistFormValues } from '../schemas/artist.schema';

export function useCreateArtist() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: ArtistFormValues) => createArtist(input),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['artists'] });
        },
    });
}