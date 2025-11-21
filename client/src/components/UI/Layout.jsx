import React from 'react';
import { cn } from '../../lib/utils';

export function Container({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function Section({ className, children, ...props }) {
  return (
    <section
      className={cn("py-8 md:py-12 lg:py-16", className)}
      {...props}
    >
      {children}
    </section>
  );
}

export function GlassCard({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-zinc-800/50 bg-zinc-950/50 backdrop-blur-xl shadow-2xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function GradientText({ className, children, from = "from-white", via = "via-zinc-200", to = "to-zinc-400", ...props }) {
  return (
    <span
      className={cn(
        "bg-gradient-to-r bg-clip-text text-transparent",
        from,
        via,
        to,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
