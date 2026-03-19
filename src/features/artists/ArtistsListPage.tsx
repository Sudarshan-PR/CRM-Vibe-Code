import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Loading } from '@/components/ui/Loading';
import { useArtists } from './hooks/useArtists';

export function ArtistsListPage() {
  const { data, isLoading, error } = useArtists();
  if (isLoading) return <Loading />;
  if (error) return <div className="text-sm text-red-600">Failed to load artists.</div>;

  return (
    <Card>
      <h2 className="text-xl font-semibold">Artists</h2>
      {data?.length ? (
        <div className="mt-4 space-y-3">
          {data.map((artist) => (
            <div key={artist.id} className="rounded-2xl border border-black/10 p-4">
              <div className="font-medium">{artist.name}</div>
              <div className="text-sm text-black/60">{artist.phone_number}{artist.email ? ` • ${artist.email}` : ''}</div>
            </div>
          ))}
        </div>
      ) : <div className="mt-4"><EmptyState title="No artists yet" /></div>}
    </Card>
  );
}
