import { supabase } from '@/lib/supabase';
import type { Appointment } from '@/types/models';

export async function fetchAppointments(): Promise<Appointment[]> {
  const { data, error } = await supabase.from('appointments').select('*').order('start_time', { ascending: true });
  if (error) throw error;
  return data ?? [];
}
