import { addMinutes, format } from 'date-fns';

export function formatDateTime(value: string) {
    return format(new Date(value), 'MMM d, yyyy h:mm a');
}

export function calcEndTime(startTime: string | Date, durationMinutes: number) {
  return addMinutes(new Date(startTime), durationMinutes).toISOString();
}