import { useState } from 'react';
import { useUploadAppointmentImage } from '../hooks/useUploadAppointmentImage';

type Props = {
    appointmentId: string;
};

export function ImageUploader({ appointmentId }: Props) {
    const [file, setFile] = useState<File | null>(null);
    const mutation = useUploadAppointmentImage(appointmentId);

    const onUpload = async () => {
        if (!file) return;
        await mutation.mutateAsync(file);
        setFile(null);
    };

    return (
        <section className="rounded-2xl border border-black/10 bg-white p-4">
            <h2 className="text-lg font-semibold">Upload Images</h2>

            <div className="mt-4 flex flex-col gap-3">
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    className="block w-full text-sm"
                />

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={onUpload}
                        disabled={!file || mutation.isPending}
                        className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                    >
                        {mutation.isPending ? 'Uploading...' : 'Upload'}
                    </button>
                </div>
            </div>
        </section>
    );
}