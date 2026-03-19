import { useParams } from 'react-router-dom';
import { Card } from '@/components/ui/Card';

export function AppointmentDetailPage() {
  const { id } = useParams();
  return (
    <Card>
      <h2 className="text-xl font-semibold">Appointment Detail</h2>
      <p className="mt-2 text-sm text-black/60">Appointment ID: {id}</p>
      <p className="mt-4 text-sm text-black/60">Notes and image gallery can be added here.</p>
    </Card>
  );
}
