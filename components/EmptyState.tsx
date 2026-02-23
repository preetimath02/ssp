import React from 'react'

interface EmptyStateProps {
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-md py-xl px-lg text-center">
      <div className="w-12 h-12 rounded-[4px] bg-[#F0EFEC] flex items-center justify-center">
        <span className="text-2xl">→</span>
      </div>
      <div>
        <h3 className="font-serif text-lg font-600 text-foreground mb-xs">
          {title}
        </h3>
        <p className="text-base text-[#666666] max-w-prose">
          {description}
        </p>
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-md px-md py-sm bg-accent text-white rounded-[4px] font-500 transition-all duration-150 ease-in-out hover:bg-[#A00000] active:bg-[#700000]"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
