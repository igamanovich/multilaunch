import { clsx } from 'clsx';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary';

const base =
  'inline-flex items-center justify-center rounded-theme px-5 py-2.5 font-semibold transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary',
  secondary: 'border border-muted/40 text-foreground',
};

/** A link styled as a button: every action on a marketing page is navigation. */
export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<'a'> & { variant?: Variant }) {
  return <a className={clsx(base, variants[variant], className)} {...props} />;
}
