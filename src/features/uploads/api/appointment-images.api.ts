import { supabase } from '@/lib/supabase';
import type { AppointmentImage } from '@/types/models';

export type AppointmentImageWithUrl = AppointmentImage & {
    signedUrl: string | null;
};

export async function fetchAppointmentImages(
    appointmentId: string
): Promise<AppointmentImageWithUrl[]> {
    const { data, error } = await supabase
        .from('appointment_images')
        .select('*')
        .eq('appointment_id', appointmentId)
        .order('created_at', { ascending: false });

    if (error) throw error;

    const rows = data ?? [];
    const enriched = await Promise.all(
        rows.map(async (row) => {
            const { data: signed, error: signedError } = await supabase.storage
                .from('appointment-images')
                .createSignedUrl(row.storage_path, 60 * 60);

            return {
                ...row,
                signedUrl: signedError ? null : signed?.signedUrl ?? null,
            };
        })
    );

    return enriched;
}

export async function uploadAppointmentImage(params: {
    appointmentId: string;
    file: File;
}): Promise<AppointmentImage> {
    const { appointmentId, file } = params;
    const extension = file.name.split('.').pop() || 'png';
    const fileName = `${crypto.randomUUID()}.${extension}`;
    const storagePath = `${appointmentId}/${fileName}`;

    const { error: uploadError } = await supabase.storage
        .from('appointment-images')
        .upload(storagePath, file, {
            contentType: file.type,
            upsert: false,
        });

    if (uploadError) throw uploadError;

    const { data, error } = await supabase
        .from('appointment_images')
        .insert([
            {
                appointment_id: appointmentId,
                storage_path: storagePath,
                original_filename: file.name,
                mime_type: file.type,
            },
        ])
        .select('*')
        .single();

    if (error) throw error;
    return data;
}

export async function deleteAppointmentImage(image: AppointmentImage): Promise<void> {
    const { error: dbError } = await supabase
        .from('appointment_images')
        .delete()
        .eq('id', image.id);

    if (dbError) throw dbError;

    const { error: storageError } = await supabase.storage
        .from('appointment-images')
        .remove([image.storage_path]);

    if (storageError) throw storageError;
}