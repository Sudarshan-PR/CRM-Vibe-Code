import { Link } from 'react-router-dom';
import { useArtists } from './hooks/useArtists';

export function ArtistsListPage() {
    const { data, isLoading, error } = useArtists();

    if (isLoading) {
        return <div className="p-6">Loading artists...</div>;
    }

    if (error) {
        return <div className="p-6 text-red-600">Failed to load artists.</div>;
    }

    return (
        <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Artists</h1>
                <Link to="/artists/new" className="rounded-xl bg-black px-4 py-2 text-white">
                    Add Artist
                </Link>
            </div>

            <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
                {data?.length ? (
                    data.map((artist) => (
                        <div key={artist.id} className="px-4 py-3">
                            <div className="font-medium">{artist.name}</div>
                            <div className="text-sm text-black/60">
                                {artist.phone_number}
                                {artist.email ? ` • ${artist.email}` : ''}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-4 py-8 text-sm text-black/60">No artists yet.</div>
                )}
            </div>
        </div>
    );
}