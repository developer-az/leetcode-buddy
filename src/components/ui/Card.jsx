import React from 'react';
import { cn } from '../../lib/utils';

const Card = React.forwardRef(({ className, children, ...props }, ref) => {
    return (
        <div
            ref={ref}
            className={cn(
                'rounded-xl border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl text-card-foreground shadow',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
});
Card.displayName = 'Card';

export { Card };
