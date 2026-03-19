import { supabase } from '@/lib/supabase';
import type { Artist } from '@/types/models';

export async function fetchArtists(): Promise<Artist[]> {
  const { data, error } = await supabase.from('artists').select('*').order('name');
  if (error) throw error;
  return data ?? [];
}
