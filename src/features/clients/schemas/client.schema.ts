import { z } from 'zod';

export const clientSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    phone_number: z.string().min(1, 'Phone number is required'),
    email: z.string().email('Enter a valid email').optional().or(z.literal('')),
});

export type ClientFormValues = z.infer<typeof clientSchema>;