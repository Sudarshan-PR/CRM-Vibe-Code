export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      clients: {
        Row: {
          id: string;
          name: string;
          phone_number: string;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone_number: string;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['clients']['Insert']>;
      };
      artists: {
        Row: {
          id: string;
          name: string;
          phone_number: string;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone_number: string;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['artists']['Insert']>;
      };
      appointments: {
        Row: {
          id: string;
          client_id: string;
          artist_id: string;
          start_time: string;
          end_time: string;
          duration_minutes: number;
          status: 'booked' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          artist_id: string;
          start_time: string;
          end_time: string;
          duration_minutes?: number;
          status?: 'booked' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['appointments']['Insert']>;
      };
      client_notes: {
        Row: {
          id: string;
          client_id: string;
          note: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          note: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['client_notes']['Insert']>;
      };
      appointment_notes: {
        Row: {
          id: string;
          appointment_id: string;
          note: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          appointment_id: string;
          note: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['appointment_notes']['Insert']>;
      };
      appointment_images: {
        Row: {
          id: string;
          appointment_id: string;
          storage_path: string;
          original_filename: string | null;
          mime_type: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          appointment_id: string;
          storage_path: string;
          original_filename?: string | null;
          mime_type?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['appointment_images']['Insert']>;
      };
    };
    Enums: {
      appointment_status: 'booked' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
    };
  };
};
