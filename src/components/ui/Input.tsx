import * as React from 'react';

export const Input = React.forwardRef<
    HTMLInputElement,
    React.InputHTMLAttributes<HTMLInputElement>
>(function Input({ className = '', ...props }, ref) {
    return (
        <input
            ref={ref}
            className={`w-full rounded-xl border border-black/10 px-4 py-2 outline-none focus:border-black ${className}`}
            {...props}
        />
    );
});