import { useQuery } from '@tanstack/react-query';
import { fetchClientById } from '../api/clients.api';

export function useClient(id?: string) {
  return useQuery({ queryKey: ['clients', id], queryFn: () => fetchClientById(id as string), enabled: Boolean(id) });
}
