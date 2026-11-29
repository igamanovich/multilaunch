import { clsx } from 'clsx';
import type { ComponentProps } from 'react';

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={clsx('rounded-theme border border-muted/20 bg-surface p-6', className)} {...props} />
  );
}
