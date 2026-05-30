import { supabase } from '@/lib/supabase';
import type { AppointmentNote } from '@/types/models';

export async function fetchAppointmentNotes(appointmentId: string): Promise<AppointmentNote[]> {
    const { data, error } = await supabase
        .from('appointment_notes')
        .select('*')
        .eq('appointment_id', appointmentId)
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data ?? [];
}

export async function createAppointmentNote(input: {
    appointment_id: string;
    note: string;
}): Promise<AppointmentNote> {
    const { data, error } = await supabase
        .from('appointment_notes')
        .insert([
            {
                appointment_id: input.appointment_id,
                note: input.note,
            },
        ])
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

export async function deleteAppointmentNote(id: string): Promise<void> {
    const { error } = await supabase.from('appointment_notes').delete().eq('id', id);
    if (error) throw error;
}