import { Link, useParams } from 'react-router-dom';
import { useClient } from './hooks/useClient';
import { ClientNotesPanel } from '@/features/notes/components/ClientNotesPanel';
import { ClientAppointmentsPanel } from './components/ClientAppointmentsPanel';

export function ClientDetailPage() {
    const { id } = useParams();
    const { data, isLoading, error } = useClient(id ?? '');

    if (!id) return <div className="p-6">Missing client id.</div>;
    if (isLoading) return <div className="p-6">Loading client...</div>;
    if (error) return <div className="p-6 text-red-600">Failed to load client.</div>;
    if (!data) return <div className="p-6">Client not found.</div>;

    return (
        <div className="space-y-6 p-6">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <div className="text-sm text-black/50">Client Detail</div>
                    <h1 className="text-2xl font-semibold">{data.name}</h1>
                    <div className="mt-2 text-sm text-black/70">
                        {data.phone_number}
                        {data.email ? ` • ${data.email}` : ''}
                    </div>
                </div>

                <Link
                    to="/clients"
                    className="rounded-xl border border-black/10 px-4 py-2 text-sm"
                >
                    Back to Clients
                </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <ClientNotesPanel clientId={data.id} />
                <ClientAppointmentsPanel clientId={data.id} />
            </div>
        </div>
    );
}