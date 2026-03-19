import { useQuery } from '@tanstack/react-query';
import { fetchArtists } from '../api/artists.api';

export function useArtists() {
  return useQuery({ queryKey: ['artists'], queryFn: fetchArtists });
}
