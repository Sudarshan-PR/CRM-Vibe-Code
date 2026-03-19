import { Button } from '@/components/ui/Button';

export function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-black/10 bg-white px-4 py-4 md:px-6">
      <div>
        <div className="text-lg font-semibold">Appointment Booking</div>
        <div className="text-sm text-black/60">Clients, artists, scheduling, notes, and images</div>
      </div>
      <Button type="button">Sign out</Button>
    </header>
  );
}
