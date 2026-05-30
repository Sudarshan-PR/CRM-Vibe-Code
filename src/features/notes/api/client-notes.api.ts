import { supabase } from '@/lib/supabase';
import type { ClientNote } from '@/types/models';

export async function fetchClientNotes(clientId: string): Promise<ClientNote[]> {
    const { data, error } = await supabase
        .from('client_notes')
        .select('*')
        .eq('client_id', clientId)
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data ?? [];
}

export async function createClientNote(input: {
    client_id: string;
    note: string;
}): Promise<ClientNote> {
    const { data, error } = await supabase
        .from('client_notes')
        .insert([
            {
                client_id: input.client_id,
                note: input.note,
            },
        ])
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

export async function deleteClientNote(id: string): Promise<void> {
    const { error } = await supabase.from('client_notes').delete().eq('id', id);
    if (error) throw error;
}