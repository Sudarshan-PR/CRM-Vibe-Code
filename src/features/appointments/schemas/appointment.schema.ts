import { z } from 'zod';

export const appointmentSchema = z.object({
    client_id: z.string().min(1, 'Select a client'),
    artist_id: z.string().min(1, 'Select an artist'),
    start_time: z.string().min(1, 'Start time is required'),
    end_time: z.string().min(1, 'End time is required'),
    duration_minutes: z.coerce.number().int().positive('Duration must be greater than 0'),
    status: z.enum(['booked', 'confirmed', 'completed', 'cancelled', 'no_show']),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;