import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Input({
  label,
  error,
  helperText,
  id,
  className = '',
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-500 text-foreground"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`px-sm py-sm border border-[var(--color-border)] rounded-[4px] bg-white text-foreground transition-all duration-150 ease-in-out focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-10 disabled:opacity-50 disabled:cursor-not-allowed ${error ? 'border-[#DC2626]' : ''} ${className}`}
        {...props}
      />
      {error && (
        <span className="text-sm text-[#DC2626]" role="alert">
          {error}
        </span>
      )}
      {helperText && !error && (
        <span className="text-sm text-[#666666]">{helperText}</span>
      )}
    </div>
  )
}
