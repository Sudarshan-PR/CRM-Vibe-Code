import type { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={cn('rounded-2xl border border-black/10 bg-white p-5 shadow-soft', className)}>{children}</div>;
}
