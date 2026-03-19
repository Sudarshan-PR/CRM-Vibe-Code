import { supabase } from '@/lib/supabase';
import type { Artist } from '@/types/models';
import type { ArtistFormValues } from '../schemas/artist.schema';

export async function createArtist(input: ArtistFormValues): Promise<Artist> {
    const { data, error } = await supabase
        .from('artists')
        .insert([
            {
                name: input.name,
                phone_number: input.phone_number,
                email: input.email || null,
            },
        ])
        .select('*')
        .single();

    if (error) throw error;
    return data;
}