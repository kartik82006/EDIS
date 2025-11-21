import React from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = {
  variant: {
    default: "bg-white text-black hover:bg-white/90",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-zinc-800 bg-transparent hover:bg-zinc-800 hover:text-white",
    secondary: "bg-zinc-800 text-white hover:bg-zinc-700",
    ghost: "hover:bg-zinc-800 hover:text-white",
    link: "text-white underline-offset-4 hover:underline",
  },
  size: {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  },
};

export function Button({ 
  className, 
  variant = "default", 
  size = "default", 
  children,
  ...props 
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-black transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        buttonVariants.variant[variant],
        buttonVariants.size[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
