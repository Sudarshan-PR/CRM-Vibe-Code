import { useState } from 'react';
import { useAppointmentNotes } from '../hooks/useAppointmentNotes';
import { useCreateAppointmentNote } from '../hooks/useCreateAppointmentNote';
import { useDeleteAppointmentNote } from '../hooks/useDeleteAppointmentNote';

type Props = {
    appointmentId: string;
};

export function AppointmentNotesPanel({ appointmentId }: Props) {
    const [note, setNote] = useState('');
    const notesQuery = useAppointmentNotes(appointmentId);
    const createMutation = useCreateAppointmentNote();
    const deleteMutation = useDeleteAppointmentNote(appointmentId);

    const onAddNote = async () => {
        const trimmed = note.trim();
        if (!trimmed) return;

        await createMutation.mutateAsync({
            appointment_id: appointmentId,
            note: trimmed,
        });

        setNote('');
    };

    return (
        <section className="rounded-2xl border border-black/10 bg-white p-4">
            <h2 className="text-lg font-semibold">Appointment Notes</h2>

            <div className="mt-4">
        <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a note..."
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
                    <div className="text-sm text-black/50">No appointment notes yet.</div>
                )}
            </div>
        </section>
    );
}