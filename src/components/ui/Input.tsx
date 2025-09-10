import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, label, error, startAdornment, endAdornment, ...props },
    ref
  ) => {
    return (
      <div className="relative w-full">
        {label && (
          <label htmlFor={props.id || props.name} className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {startAdornment && (
            <div className="absolute left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              {startAdornment}
            </div>
          )}
          <input
            ref={ref}
            className={clsx(
              'block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm',
              'placeholder-gray-400 text-gray-900',
              {
                'pl-10': startAdornment,
                'pr-10': endAdornment,
                'border-red-500 focus:border-red-500 focus:ring-red-500': error,
              },
              className
            )}
            {...props}
          />
          {endAdornment && (
            <div className="absolute right-0 pr-3 flex items-center text-gray-400">
              {endAdornment}
            </div>
          )}
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export default Input;