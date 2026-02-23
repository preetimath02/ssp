import React from 'react'

interface PageLayoutProps {
  topBar: React.ReactNode
  contextHeader: React.ReactNode
  primaryContent: React.ReactNode
  secondaryContent?: React.ReactNode
  footer: React.ReactNode
}

export function PageLayout({
  topBar,
  contextHeader,
  primaryContent,
  secondaryContent,
  footer,
}: PageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Bar */}
      {topBar}

      {/* Context Header */}
      {contextHeader}

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Primary Workspace (70%) */}
        <div className="flex-[0_0_70%] overflow-auto">
          <div className="px-lg py-lg">
            {primaryContent}
          </div>
        </div>

        {/* Divider */}
        <div className="w-px bg-[var(--color-border)]"></div>

        {/* Secondary Panel (30%) */}
        <div className="flex-[0_0_30%] overflow-auto bg-white border-l border-[var(--color-border)]">
          <div className="px-lg py-lg">
            {secondaryContent}
          </div>
        </div>
      </div>

      {/* Footer */}
      {footer}
    </div>
  )
}
