import { supabase } from '@/lib/supabase';
import type { Client } from '@/types/models';
import type { ClientFormValues } from '../schemas/client.schema';

export async function createClient(input: ClientFormValues): Promise<Client> {
    const { data, error } = await supabase
        .from('clients')
        .insert({
            name: input.name,
            phone_number: input.phone_number,
            email: input.email || null,
        })
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

export async function updateClient(id: string, input: ClientFormValues): Promise<Client> {
    const { data, error } = await supabase
        .from('clients')
        .update({
            name: input.name,
            phone_number: input.phone_number,
            email: input.email || null,
        })
        .eq('id', id)
        .select('*')
        .single();

    if (error) throw error;
    return data;
}