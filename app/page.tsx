'use client'

import { Button } from '@/components/Button'
import { Card, CardContent, CardHeader } from '@/components/Card'
import { ContextHeader } from '@/components/ContextHeader'
import { EmptyState } from '@/components/EmptyState'
import { Input } from '@/components/Input'
import { PageLayout } from '@/components/PageLayout'
import { ProofFooter } from '@/components/ProofFooter'
import { TopBar } from '@/components/TopBar'

export default function Home() {
  return (
    <PageLayout
      topBar={<TopBar status="Not Started" />}
      contextHeader={
        <ContextHeader
          title="Design System Foundation"
          subtitle="Premium SaaS design tokens, components, and layout patterns for the Job Notification App"
        />
      }
      primaryContent={
        <div className="max-w-prose space-y-lg">
          {/* Design System Overview */}
          <section>
            <h3 className="font-serif text-2xl font-600 mb-md text-foreground">
              System Components
            </h3>
            <div className="space-y-md">
              <Card>
                <CardHeader>
                  <h4 className="font-500">Color System</h4>
                </CardHeader>
                <CardContent>
                  <div className="space-y-sm">
                    <div className="flex items-center gap-sm">
                      <div className="w-12 h-12 rounded bg-background border border-[var(--color-border)]"></div>
                      <div>
                        <p className="font-500 text-foreground">Background</p>
                        <p className="text-sm text-[#666666]">#F7F6F3</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm">
                      <div className="w-12 h-12 rounded bg-accent"></div>
                      <div>
                        <p className="font-500 text-foreground">Accent</p>
                        <p className="text-sm text-[#666666]">#8B0000</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm">
                      <div className="w-12 h-12 rounded bg-success"></div>
                      <div>
                        <p className="font-500 text-foreground">Success</p>
                        <p className="text-sm text-[#666666]">#6B8E23</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm">
                      <div className="w-12 h-12 rounded bg-warning"></div>
                      <div>
                        <p className="font-500 text-foreground">Warning</p>
                        <p className="text-sm text-[#666666]">#D4A574</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h4 className="font-500">Typography Scale</h4>
                </CardHeader>
                <CardContent className="space-y-md">
                  <div>
                    <h1 className="text-3xl">Heading 1 - 3.5rem</h1>
                    <p className="text-sm text-[#666666] mt-xs">Serif, 700 weight, generous spacing</p>
                  </div>
                  <div>
                    <h2 className="text-2xl">Heading 2 - 2.5rem</h2>
                    <p className="text-sm text-[#666666] mt-xs">Serif, 700 weight</p>
                  </div>
                  <div>
                    <p className="text-base">Body text - 16–18px, line-height 1.6–1.8</p>
                    <p className="text-sm text-[#666666] mt-xs">Clean sans-serif for readability</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h4 className="font-500">Spacing Scale</h4>
                </CardHeader>
                <CardContent>
                  <div className="space-y-sm text-sm">
                    <div className="flex items-center">
                      <span className="w-16 font-500">8px</span>
                      <div className="h-2 bg-accent" style={{ width: '8px' }}></div>
                    </div>
                    <div className="flex items-center">
                      <span className="w-16 font-500">16px</span>
                      <div className="h-2 bg-accent" style={{ width: '16px' }}></div>
                    </div>
                    <div className="flex items-center">
                      <span className="w-16 font-500">24px</span>
                      <div className="h-2 bg-accent" style={{ width: '24px' }}></div>
                    </div>
                    <div className="flex items-center">
                      <span className="w-16 font-500">40px</span>
                      <div className="h-2 bg-accent" style={{ width: '40px' }}></div>
                    </div>
                    <div className="flex items-center">
                      <span className="w-16 font-500">64px</span>
                      <div className="h-2 bg-accent" style={{ width: '64px' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h4 className="font-500">Button Variants</h4>
                </CardHeader>
                <CardContent className="space-y-md">
                  <div className="flex gap-sm flex-wrap">
                    <Button variant="primary">Primary Button</Button>
                    <Button variant="secondary">Secondary Button</Button>
                    <Button variant="primary" size="sm">Small</Button>
                    <Button variant="primary" size="lg">Large</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h4 className="font-500">Form Elements</h4>
                </CardHeader>
                <CardContent className="space-y-md">
                  <Input
                    label="Example Input"
                    placeholder="Enter text here"
                    helperText="This is helper text"
                  />
                  <Input
                    label="Error State"
                    placeholder="This field has an error"
                    error="This field is required"
                  />
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      }
      secondaryContent={
        <div className="space-y-lg">
          <div>
            <h4 className="font-serif text-lg font-600 mb-sm text-foreground">
              Design System Info
            </h4>
            <p className="text-sm text-[#666666] leading-relaxed">
              This design system foundation establishes the visual language for a premium SaaS job notification application. All components follow strict design rules for consistency.
            </p>
          </div>

          <div className="bg-[#F0EFEC] rounded-[4px] p-md">
            <h5 className="font-500 text-foreground mb-xs text-sm">Key Principles</h5>
            <ul className="space-y-xs text-sm text-[#666666]">
              <li>• Calm and intentional</li>
              <li>• Consistent spacing</li>
              <li>• Clear typography hierarchy</li>
              <li>• Subtle, not flashy</li>
              <li>• Accessible interactions</li>
            </ul>
          </div>

          <Button variant="secondary" className="w-full text-center justify-center">
            View Documentation
          </Button>
        </div>
      }
      footer={<ProofFooter />}
    />
  )
}
