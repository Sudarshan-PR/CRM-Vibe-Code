import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { clientSchema, type ClientFormValues } from '../schemas/client.schema';
import { useCreateClient } from '../hooks/useCreateClient';

export function ClientForm({
                               defaultValues,
                               mode = 'create',
                               onSuccess,
                           }: {
    defaultValues?: Partial<ClientFormValues>;
    mode?: 'create' | 'edit';
    onSuccess?: () => void;
}) {
    const navigate = useNavigate();
    const mutation = useCreateClient();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ClientFormValues>({
        resolver: zodResolver(clientSchema),
        defaultValues: {
            name: '',
            phone_number: '',
            email: '',
            ...defaultValues,
        },
    });

    useEffect(() => {
        if (defaultValues) {
            reset({
                name: '',
                phone_number: '',
                email: '',
                ...defaultValues,
            });
        }
    }, [defaultValues, reset]);

    const onSubmit = async (values: ClientFormValues) => {
        await mutation.mutateAsync(values);
        onSuccess?.();
        navigate('/clients');
    };

    return (
        <Card>
            <h1 className="text-2xl font-semibold">
                {mode === 'create' ? 'Add Client' : 'Edit Client'}
            </h1>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label className="mb-1 block text-sm font-medium">Name</label>
                    <Input placeholder="Client name" {...register('name')} />
                    {errors.name ? (
                        <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    ) : null}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Phone Number</label>
                    <Input placeholder="Phone number" {...register('phone_number')} />
                    {errors.phone_number ? (
                        <p className="mt-1 text-xs text-red-600">{errors.phone_number.message}</p>
                    ) : null}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Email</label>
                    <Input type="email" placeholder="Optional email" {...register('email')} />
                    {errors.email ? (
                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    ) : null}
                </div>

                <div className="flex gap-3 pt-2">
                    <Button type="submit" disabled={mutation.isPending}>
                        {mutation.isPending ? 'Saving...' : mode === 'create' ? 'Create Client' : 'Update Client'}
                    </Button>
                    <Button type="button" className="bg-black/10 text-black" onClick={() => navigate('/clients')}>
                        Cancel
                    </Button>
                </div>
            </form>
        </Card>
    );
}