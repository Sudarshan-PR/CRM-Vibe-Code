import { Card } from '@/components/ui/Card';

export function DashboardPage() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card><div className="text-sm text-black/60">Today&apos;s appointments</div><div className="mt-2 text-3xl font-semibold">0</div></Card>
      <Card><div className="text-sm text-black/60">Upcoming appointments</div><div className="mt-2 text-3xl font-semibold">0</div></Card>
      <Card><div className="text-sm text-black/60">Active clients</div><div className="mt-2 text-3xl font-semibold">0</div></Card>
    </div>
  );
}
