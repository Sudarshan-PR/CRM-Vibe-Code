import type { Database } from './database';

export type Client = Database['public']['Tables']['clients']['Row'];
export type Artist = Database['public']['Tables']['artists']['Row'];
export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type ClientNote = Database['public']['Tables']['client_notes']['Row'];
export type AppointmentNote = Database['public']['Tables']['appointment_notes']['Row'];
export type AppointmentImage = Database['public']['Tables']['appointment_images']['Row'];
