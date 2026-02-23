import React from 'react'

interface TopBarProps {
  currentStep?: number
  totalSteps?: number
  status?: 'Not Started' | 'In Progress' | 'Shipped'
}

export function TopBar({
  currentStep,
  totalSteps,
  status = 'Not Started',
}: TopBarProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'Shipped':
        return 'bg-success text-white'
      case 'In Progress':
        return 'bg-warning text-foreground'
      case 'Not Started':
      default:
        return 'bg-[#E5E4E0] text-foreground'
    }
  }

  return (
    <div className="bg-white border-b border-[var(--color-border)] px-lg py-sm">
      <div className="flex items-center justify-between gap-md">
        {/* Left: App Name */}
        <div className="flex-shrink-0">
          <h1 className="text-lg font-600 font-serif text-foreground">
            Job Notification App
          </h1>
        </div>

        {/* Center: Progress Indicator */}
        {currentStep !== undefined && totalSteps !== undefined && (
          <div className="flex-1 text-center">
            <span className="text-sm font-500 text-foreground">
              Step {currentStep} / {totalSteps}
            </span>
          </div>
        )}

        {/* Right: Status Badge */}
        <div className="flex-shrink-0">
          <div className={`px-md py-xs rounded-[4px] text-sm font-500 ${getStatusColor()}`}>
            {status}
          </div>
        </div>
      </div>
    </div>
  )
}
