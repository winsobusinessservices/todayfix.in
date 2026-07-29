import React, { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className={`grid gap-1.5 ${className}`}>
      {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
      <input
        ref={ref}
        className={`focus-ring h-11 w-full rounded-md border bg-white px-3 text-sm text-ink ${
          error ? 'border-red-500' : 'border-line'
        }`}
        {...props}
      />
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
