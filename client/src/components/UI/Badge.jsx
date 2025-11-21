import React from 'react';
import { cn } from '../../lib/utils';

const badgeVariants = {
  variant: {
    default: "border-transparent bg-zinc-900 text-zinc-50 hover:bg-zinc-800",
    secondary: "border-transparent bg-zinc-800 text-zinc-100 hover:bg-zinc-700",
    destructive: "border-transparent bg-red-900 text-red-50 hover:bg-red-800",
    outline: "text-zinc-50 border-zinc-800",
  },
};

export function Badge({ className, variant = "default", ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2",
        badgeVariants.variant[variant],
        className
      )}
      {...props}
    />
  );
}
