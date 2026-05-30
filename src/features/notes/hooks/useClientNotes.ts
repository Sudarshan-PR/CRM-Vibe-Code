import { useQuery } from '@tanstack/react-query';
import { fetchClientNotes } from '../api/client-notes.api';

export function useClientNotes(clientId: string) {
    return useQuery({
        queryKey: ['client-notes', clientId],
        queryFn: () => fetchClientNotes(clientId),
        enabled: Boolean(clientId),
    });
}