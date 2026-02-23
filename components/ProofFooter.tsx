import React from 'react'

interface ProofItem {
  label: string
  completed: boolean
}

interface ProofFooterProps {
  items?: ProofItem[]
}

export function ProofFooter({
  items = [
    { label: 'UI Built', completed: false },
    { label: 'Logic Working', completed: false },
    { label: 'Test Passed', completed: false },
    { label: 'Deployed', completed: false },
  ],
}: ProofFooterProps) {
  return (
    <footer className="bg-white border-t border-[var(--color-border)] px-lg py-lg mt-auto">
      <div className="flex items-center gap-md flex-wrap">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-xs">
            <input
              type="checkbox"
              checked={item.completed}
              disabled
              className="w-xs h-xs accent-accent cursor-not-allowed"
              aria-label={item.label}
            />
            <span
              className={`text-sm ${
                item.completed ? 'text-success font-600' : 'text-foreground'
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </footer>
  )
}
