import React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-9 w-full rounded-md border border-white/10 bg-black/30 px-3 py-1 text-sm shadow-sm transition-all placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:border-[var(--accent)]/50 focus-visible:ring-1 focus-visible:ring-[var(--accent)]/20 disabled:cursor-not-allowed disabled:opacity-50 text-white font-[var(--font-display)]',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };
