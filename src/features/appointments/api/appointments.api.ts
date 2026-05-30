import { supabase } from '@/lib/supabase';
import type { Appointment, AppointmentDetail } from '@/types/models';
import type { AppointmentFormValues } from '../schemas/appointment.schema';

export async function fetchAppointments(): Promise<Appointment[]> {
    const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('start_time', { ascending: true });

    if (error) throw error;
    return data ?? [];
}

export async function fetchAppointmentsByClient(clientId: string): Promise<Appointment[]> {
    const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('client_id', clientId)
        .order('start_time', { ascending: false });

    if (error) throw error;
    return data ?? [];
}

export async function fetchAppointmentDetail(id: string): Promise<AppointmentDetail | null> {
    const { data, error } = await supabase
        .from('appointments')
        .select(
            `
      *,
      client:clients(id, name, phone_number, email),
      artist:artists(id, name, phone_number, email)
    `
        )
        .eq('id', id)
        .single();

    if (error) {
        if ((error as { code?: string }).code === 'PGRST116') return null;
        throw error;
    }

    return data as AppointmentDetail;
}

export async function createAppointment(input: AppointmentFormValues): Promise<Appointment> {
    const { data, error } = await supabase
        .from('appointments')
        .insert([
            {
                client_id: input.client_id,
                artist_id: input.artist_id,
                start_time: input.start_time,
                end_time: input.end_time,
                duration_minutes: input.duration_minutes,
                status: input.status,
            },
        ])
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

export async function updateAppointment(
    id: string,
    input: AppointmentFormValues
): Promise<Appointment> {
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