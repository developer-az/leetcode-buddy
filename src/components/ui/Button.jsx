import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-[var(--accent)] text-[#0a0c10] hover:brightness-110 font-semibold',
  outline:
    'bg-transparent border border-white/10 hover:border-[var(--accent)]/40 hover:bg-white/5 text-[var(--text-primary)]',
  ghost: 'bg-transparent hover:bg-white/5 text-[var(--text-muted)] hover:text-white',
  danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20',
  secondary: 'bg-[var(--bg-elevated)] text-white border border-white/8 hover:border-white/20',
};

const sizes = {
  default: 'h-9 px-4 py-2',
  sm: 'h-8 px-3 text-xs',
  lg: 'h-11 px-6 text-sm',
  icon: 'h-9 w-9 p-0 flex items-center justify-center',
};

const base =
  'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer no-underline active:scale-[0.98]';

const Button = React.forwardRef(
  ({ className, variant = 'default', size = 'default', children, to, type = 'button', ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);

    if (to) {
      return (
        <Link ref={ref} to={to} className={classes} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
