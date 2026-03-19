import { useParams } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Loading } from '@/components/ui/Loading';
import { useClient } from './hooks/useClient';

export function ClientDetailPage() {
  const { id } = useParams();
  const { data, isLoading } = useClient(id);

  if (isLoading) return <Loading />;
  if (!data) return <div className="text-sm text-black/60">Client not found.</div>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <h2 className="text-xl font-semibold">{data.name}</h2>
        <div className="mt-2 text-sm text-black/60">{data.phone_number}</div>
        {data.email ? <div className="text-sm text-black/60">{data.email}</div> : null}
      </Card>
      <Card>
        <div className="text-sm font-medium">Client Notes</div>
        <div className="mt-3 text-sm text-black/60">Notes panel placeholder</div>
      </Card>
    </div>
  );
}
