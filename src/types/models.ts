import type { Database } from './supabase';

export type Client = Database['public']['Tables']['clients']['Row'];
export type Artist = Database['public']['Tables']['artists']['Row'];
export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type ClientNote = Database['public']['Tables']['client_notes']['Row'];
export type AppointmentNote = Database['public']['Tables']['appointment_notes']['Row'];
export type AppointmentImage = Database['public']['Tables']['appointment_images']['Row'];

export type ClientRow = Database['public']['Tables']['clients']['Row'];
export type ClientInsert = Database['public']['Tables']['clients']['Insert'];
export type ClientUpdate = Database['public']['Tables']['clients']['Update'];

export type AppointmentDetail = Appointment & {
    client: Pick<Client, 'id' | 'name' | 'phone_number' | 'email'> | null;
    artist: Pick<Artist, 'id' | 'name' | 'phone_number' | 'email'> | null;
};

export type AppointmentImageWithUrl = AppointmentImage & {
    signedUrl: string | null;
};