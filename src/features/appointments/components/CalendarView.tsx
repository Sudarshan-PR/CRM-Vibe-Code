import { useMemo, useState } from 'react';
import {
    addDays,
    addMinutes,
    differenceInMinutes,
    endOfWeek,
    format,
    isSameDay,
    isSameMonth,
    startOfWeek,
} from 'date-fns';
import type { Appointment } from '@/types/models';

type CalendarViewProps = {
    appointments: Appointment[];
    onAppointmentClick?: (appointment: Appointment) => void;
};

const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 8 AM - 8 PM

function toDate(value: string) {
    return new Date(value);
}

function getHourLabel(hour: number) {
    return format(new Date().setHours(hour, 0, 0, 0), 'h a');
}

function getAppointmentTop(startTime: string) {
    const date = toDate(startTime);
    const hour = date.getHours();
    const minutes = date.getMinutes();
    const baseHour = 8;
    return ((hour - baseHour) * 64) + (minutes / 60) * 64;
}

function getAppointmentHeight(startTime: string, endTime: string) {
    const minutes = Math.max(15, differenceInMinutes(toDate(endTime), toDate(startTime)));
    return (minutes / 60) * 64;
}

export function CalendarView({ appointments, onAppointmentClick }: CalendarViewProps) {
    const [currentDate, setCurrentDate] = useState(new Date());

    const weekStart = useMemo(() => startOfWeek(currentDate, { weekStartsOn: 0 }), [currentDate]);
    const weekEnd = useMemo(() => endOfWeek(currentDate, { weekStartsOn: 0 }), [currentDate]);

    const weekDays = useMemo(
        () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
        [weekStart]
    );

    const weekAppointments = useMemo(() => {
        return appointments.filter((appointment) => {
            const start = toDate(appointment.start_time);
            return start >= weekStart && start <= weekEnd;
        });
    }, [appointments, weekStart, weekEnd]);

    return (
        <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
                <button
                    type="button"
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm hover:bg-black/5"
                    onClick={() => setCurrentDate((date) => addDays(date, -7))}
                >
                    Previous
                </button>

                <div className="text-sm font-medium">
                    {format(weekStart, 'MMM d')} – {format(weekEnd, 'MMM d, yyyy')}
                </div>

                <button
                    type="button"
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm hover:bg-black/5"
                    onClick={() => setCurrentDate((date) => addDays(date, 7))}
                >
                    Next
                </button>
            </div>

            <div className="grid grid-cols-7 gap-2 border-b border-black/10 pb-2">
                {weekDays.map((day) => (
                    <div key={day.toISOString()} className="text-center">
                        <div className="text-xs uppercase tracking-wide text-black/50">
                            {format(day, 'EEE')}
                        </div>
                        <div className="mt-1 text-sm font-semibold">{format(day, 'd')}</div>
                    </div>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-7 gap-2">
                {weekDays.map((day) => {
                    const dayAppointments = weekAppointments.filter((appointment) =>
                        isSameDay(toDate(appointment.start_time), day)
                    );

                    return (
                        <div
                            key={day.toISOString()}
                            className="relative min-h-[840px] rounded-xl border border-black/10 bg-black/[0.02]"
                        >
                            {HOURS.map((hour) => (
                                <div
                                    key={hour}
                                    className="absolute left-0 right-0 border-b border-dashed border-black/10 text-[10px] text-black/40"
                                    style={{ top: (hour - 8) * 64 }}
                                >
                  <span className="absolute left-1 top-0 -translate-y-1/2 bg-white px-1">
                    {getHourLabel(hour)}
                  </span>
                                </div>
                            ))}

                            {dayAppointments.map((appointment) => {
                                const top = getAppointmentTop(appointment.start_time);
                                const height = getAppointmentHeight(appointment.start_time, appointment.end_time);

                                return (
                                    <button
                                        key={appointment.id}
                                        type="button"
                                        onClick={() => onAppointmentClick?.(appointment)}
                                        className="absolute left-1 right-1 overflow-hidden rounded-xl border border-black/10 bg-white p-2 text-left shadow-sm transition hover:shadow-md"
                                        style={{
                                            top,
                                            height,
                                            minHeight: 56,
                                        }}
                                    >
                                        <div className="text-xs font-semibold uppercase tracking-wide text-black/50">
                                            {appointment.status}
                                        </div>
                                        <div className="mt-1 text-sm font-medium">
                                            {format(toDate(appointment.start_time), 'h:mm a')}
                                        </div>
                                        <div className="text-xs text-black/60">
                                            {format(toDate(appointment.end_time), 'h:mm a')}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}