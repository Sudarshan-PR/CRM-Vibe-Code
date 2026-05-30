import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { addMinutes } from 'date-fns';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useArtists } from '@/features/artists/hooks/useArtists';
import { useClients } from '@/features/clients/hooks/useClients';
import { useCreateAppointment } from '../hooks/useCreateAppointment';
import { appointmentSchema, type AppointmentFormValues } from '../schemas/appointment.schema';

function toLocalInputValue(date: Date) {
    const pad = (n: number) => String(n).padStart(2, '0');
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function AppointmentForm({
                                    defaultValues,
                                    mode = 'create',
                                    onSuccess,
                                }: {
    defaultValues?: Partial<AppointmentFormValues>;
    mode?: 'create' | 'edit';
    onSuccess?: () => void;
}) {
    const navigate = useNavigate();
    const clientsQuery = useClients();
    const artistsQuery = useArtists();
    const mutation = useCreateAppointment();

    const initialStart = useMemo(
        () => defaultValues?.start_time ?? toLocalInputValue(new Date()),
        [defaultValues?.start_time]
    );

    const {
        register,
        watch,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<AppointmentFormValues>({
        resolver: zodResolver(appointmentSchema),
        defaultValues: {
            client_id: '',
            artist_id: '',
            start_time: initialStart,
            end_time: toLocalInputValue(addMinutes(new Date(initialStart), 60)),
            duration_minutes: 60,
            status: 'booked',
            ...defaultValues,
        },
    });

    const startTime = watch('start_time');
    const duration = watch('duration_minutes');

    useEffect(() => {
        if (!startTime) return;
        const computedEnd = addMinutes(new Date(startTime), Number(duration || 0));
        reset((current) => ({ ...current, end_time: toLocalInputValue(computedEnd) }));
    }, [startTime, duration, reset]);

    const onSubmit = async (values: AppointmentFormValues) => {
        await mutation.mutateAsync(values);
        onSuccess?.();
        navigate('/appointments');
    };

    return (
        <Card>
            <h1 className="text-2xl font-semibold">
                {mode === 'create' ? 'Add Appointment' : 'Edit Appointment'}
            </h1>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label className="mb-1 block text-sm font-medium">Client</label>
                    <select
                        className="w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black"
                        {...register('client_id')}
                    >
                        <option value="">Select client</option>
                        {clientsQuery.data?.map((client) => (
                            <option key={client.id} value={client.id}>
                                {client.name}
                            </option>
                        ))}
                    </select>
                    {errors.client_id ? (
                        <p className="mt-1 text-xs text-red-600">{errors.client_id.message}</p>
                    ) : null}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Artist</label>
                    <select
                        className="w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black"
                        {...register('artist_id')}
                    >
                        <option value="">Select artist</option>
                        {artistsQuery.data?.map((artist) => (
                            <option key={artist.id} value={artist.id}>
                                {artist.name}
                            </option>
                        ))}
                    </select>
                    {errors.artist_id ? (
                        <p className="mt-1 text-xs text-red-600">{errors.artist_id.message}</p>
                    ) : null}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium">Start Time</label>
                        <Input type="datetime-local" {...register('start_time')} />
                        {errors.start_time ? (
                            <p className="mt-1 text-xs text-red-600">{errors.start_time.message}</p>
                        ) : null}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">Duration (minutes)</label>
                        <Input type="number" min={1} {...register('duration_minutes', { valueAsNumber: true })} />
                        {errors.duration_minutes ? (
                            <p className="mt-1 text-xs text-red-600">{errors.duration_minutes.message}</p>
                        ) : null}
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">End Time</label>
                    <Input type="datetime-local" {...register('end_time')} readOnly />
                    {errors.end_time ? (
                        <p className="mt-1 text-xs text-red-600">{errors.end_time.message}</p>
                    ) : null}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Status</label>
                    <select
                        className="w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black"
                        {...register('status')}
                    >
                        <option value="booked">Booked</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="no_show">No show</option>
                    </select>
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="rounded-xl bg-black px-4 py-2 text-white disabled:opacity-60"
                    >
                        {mutation.isPending ? 'Saving...' : mode === 'create' ? 'Create Appointment' : 'Update Appointment'}
                    </button>

                    <button
                        type="button"
                        className="rounded-xl border border-black/10 px-4 py-2"
                        onClick={() => navigate('/appointments')}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </Card>
    );
}