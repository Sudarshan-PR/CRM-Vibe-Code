import { useState } from 'react';
import { useClientNotes } from '../hooks/useClientNotes';
import { useCreateClientNote } from '../hooks/useCreateClientNote';
import { useDeleteClientNote } from '../hooks/useDeleteClientNote';

type Props = {
    clientId: string;
};

export function ClientNotesPanel({ clientId }: Props) {
    const [note, setNote] = useState('');
    const notesQuery = useClientNotes(clientId);
    const createMutation = useCreateClientNote();
    const deleteMutation = useDeleteClientNote(clientId);

    const onAddNote = async () => {
        const trimmed = note.trim();
        if (!trimmed) return;

        await createMutation.mutateAsync({
            client_id: clientId,
            note: trimmed,
        });

        setNote('');
    };

    return (
        <section className="rounded-2xl border border-black/10 bg-white p-4">
            <h2 className="text-lg font-semibold">Client Notes</h2>

            <div className="mt-4">
        <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a client note..."
            className="min-h-[96px] w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
        />
                <div className="mt-3 flex justify-end">
                    <button
                        type="button"
                        onClick={onAddNote}
                        disabled={createMutation.isPending}
                        className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                    >
                        {createMutation.isPending ? 'Saving...' : 'Add Note'}
                    </button>
                </div>
            </div>

            <div className="mt-5 space-y-3">
                {notesQuery.data?.length ? (
                    notesQuery.data.map((item) => (
                        <div key={item.id} className="rounded-xl border border-black/10 p-3">
                            <div className="text-sm text-black/80">{item.note}</div>
                            <div className="mt-2 flex items-center justify-between text-xs text-black/50">
                                <span>{new Date(item.created_at).toLocaleString()}</span>
                                <button
                                    type="button"
                                    onClick={() => deleteMutation.mutate(item.id)}
                                    className="text-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-sm text-black/50">No client notes yet.</div>
                )}
            </div>
        </section>
    );
}