'use client';

import { forwardRef, ForwardedRef, HTMLAttributes } from 'react';

interface LoaderProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

const Loader = forwardRef(
  (
    { size = 'md', color = '#2F4CDD', className, ...props }: LoaderProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    const sizes = {
      sm: 'h-6 w-6',
      md: 'h-8 w-8',
      lg: 'h-10 w-10',
    };

    return (
      <div ref={ref} className={`relative ${sizes[size]} ${className}`} {...props}>
        <svg
          className="animate-spin absolute inset-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  },
);

Loader.displayName = 'Loader';

export default Loader;
