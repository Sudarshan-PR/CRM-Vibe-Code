import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { artistSchema, type ArtistFormValues } from '../schemas/artist.schema';
import { useCreateArtist } from '../hooks/useCreateArtist';

export function ArtistForm() {
    const navigate = useNavigate();
    const mutation = useCreateArtist();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ArtistFormValues>({
        resolver: zodResolver(artistSchema),
        defaultValues: {
            name: '',
            phone_number: '',
            email: '',
        },
    });

    const onSubmit = async (values: ArtistFormValues) => {
        await mutation.mutateAsync(values);
        navigate('/artists');
    };

    return (
        <div className="mx-auto max-w-2xl rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-semibold">Add Artist</h1>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label className="mb-1 block text-sm font-medium">Name</label>
                    <input
                        className="w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black"
                        placeholder="Artist name"
                        {...register('name')}
                    />
                    {errors.name ? (
                        <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    ) : null}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Phone Number</label>
                    <input
                        className="w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black"
                        placeholder="Phone number"
                        {...register('phone_number')}
                    />
                    {errors.phone_number ? (
                        <p className="mt-1 text-xs text-red-600">{errors.phone_number.message}</p>
                    ) : null}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Email</label>
                    <input
                        type="email"
                        className="w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black"
                        placeholder="Email"
                        {...register('email')}
                    />
                    {errors.email ? (
                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    ) : null}
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="rounded-xl bg-black px-4 py-2 text-white disabled:opacity-60"
                    >
                        {mutation.isPending ? 'Saving...' : 'Create Artist'}
                    </button>

                    <button
                        type="button"
                        className="rounded-xl border border-black/10 px-4 py-2"
                        onClick={() => navigate('/artists')}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}