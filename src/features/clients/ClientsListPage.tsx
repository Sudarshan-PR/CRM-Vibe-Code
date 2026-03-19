import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
import { Loading } from '@/components/ui/Loading';
import { Card } from '@/components/ui/Card';
import { useClients } from './hooks/useClients';

export function ClientsListPage() {
    const { data, isLoading, error } = useClients();

    if (isLoading) return <Loading />;
    if (error) return <div className="text-sm text-red-600">Failed to load clients.</div>;

    return (
        <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">Clients</h2>
                <Link
                    to="/clients/new"
                    className="inline-flex items-center gap-2 rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white shadow-soft transition hover:opacity-90"
                >
                    <Plus size={16} />
                    Add Client
                </Link>
            </div>

            {data?.length ? (
                <div className="divide-y divide-black/10">
                    {data.map((client) => (
                        <Link
                            key={client.id}
                            to={`/clients/${client.id}`}
                            className="flex items-center justify-between py-3 hover:bg-black/5"
                        >
                            <div>
                                <div className="font-medium">{client.name}</div>
                                <div className="text-sm text-black/60">
                                    {client.phone_number}
                                    {client.email ? ` • ${client.email}` : ''}
                                </div>
                            </div>
                            <div className="text-sm text-black/50">View</div>
                        </Link>
                    ))}
                </div>
            ) : (
                <EmptyState title="No clients yet" description="Create a client to start booking appointments." />
            )}
        </Card>
    );
}