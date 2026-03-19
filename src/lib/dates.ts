import { addMinutes, format } from 'date-fns';

export function formatDateTime(value: string | Date) {
  return format(new Date(value), 'PP p');
}

export function calcEndTime(startTime: string | Date, durationMinutes: number) {
  return addMinutes(new Date(startTime), durationMinutes).toISOString();
}
