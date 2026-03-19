import { supabase } from '@/lib/supabase';
import type { Appointment } from '@/types/models';
import type { AppointmentFormValues } from '../schemas/appointment.schema';

export async function fetchAppointments(): Promise<Appointment[]> {
    const { data, error } = await supabase.from('appointments').select('*').order('start_time', { ascending: true });
    if (error) throw error;
    return data ?? [];
}

export async function fetchAppointmentById(id: string): Promise<Appointment | null> {
    const { data, error } = await supabase.from('appointments').select('*').eq('id', id).single();
    if (error) {
        if ((error as { code?: string }).code === 'PGRST116') return null;
        throw error;
    }
    return data;
}

export async function createAppointment(input: AppointmentFormValues): Promise<Appointment> {
    const { data, error } = await supabase
        .from('appointments')
        .insert({
            client_id: input.client_id,
            artist_id: input.artist_id,
            start_time: input.start_time,
            end_time: input.end_time,
            duration_minutes: input.duration_minutes,
            status: input.status,
        })
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

export async function updateAppointment(id: string, input: AppointmentFormValues): Promise<Appointment> {
    const { data, error } = await supabase
        .from('appointments')
        .update({
            client_id: input.client_id,
            artist_id: input.artist_id,
            start_time: input.start_time,
            end_time: input.end_time,
            duration_minutes: input.duration_minutes,
            status: input.status,
        })
        .eq('id', id)
        .select('*')
        .single();

    if (error) throw error;
    return data;
}