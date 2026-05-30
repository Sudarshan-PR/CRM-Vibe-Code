import { useDeleteAppointmentImage } from '../hooks/useDeleteAppointmentImage';
import { useAppointmentImages } from '../hooks/useAppointmentImages';

type Props = {
    appointmentId: string;
};

export function ImageGallery({ appointmentId }: Props) {
    const imagesQuery = useAppointmentImages(appointmentId);
    const deleteMutation = useDeleteAppointmentImage(appointmentId);

    return (
        <section className="rounded-2xl border border-black/10 bg-white p-4">
            <h2 className="text-lg font-semibold">Images</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {imagesQuery.data?.length ? (
                    imagesQuery.data.map((image) => (
                        <div key={image.id} className="overflow-hidden rounded-2xl border border-black/10">
                            {image.signedUrl ? (
                                <img
                                    src={image.signedUrl}
                                    alt={image.original_filename ?? 'Appointment image'}
                                    className="h-48 w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-48 items-center justify-center bg-black/5 text-sm text-black/50">
                                    No preview available
                                </div>
                            )}

                            <div className="p-3">
                                <div className="truncate text-sm font-medium">
                                    {image.original_filename ?? 'Untitled image'}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => deleteMutation.mutate(image)}
                                    className="mt-2 text-sm text-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-sm text-black/50">No images uploaded yet.</div>
                )}
            </div>
        </section>
    );
}