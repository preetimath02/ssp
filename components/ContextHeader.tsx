import React from 'react'

interface ContextHeaderProps {
  title: string
  subtitle?: string
}

export function ContextHeader({ title, subtitle }: ContextHeaderProps) {
  return (
    <div className="bg-background px-lg py-lg border-b border-[var(--color-border)]">
      <div className="max-w-prose">
        <h2 className="font-serif text-4xl font-700 text-foreground mb-md">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base text-foreground text-pretty">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
