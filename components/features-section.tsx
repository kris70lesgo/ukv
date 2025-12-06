import type React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

function FeatureCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("relative bg-[#0a0a0a] border border-border rounded-xl p-5 overflow-hidden", className)}>
      {children}
    </div>
  )
}

function Tag({
  children,
  variant = "default",
  icon,
}: {
  children: React.ReactNode
  variant?: "default" | "primary" | "secondary"
  icon?: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono",
        variant === "default" && "bg-[#1a1a1a] text-foreground/80 border border-border",
        variant === "primary" && "bg-blue-500/20 text-blue-400 border border-blue-500/30",
        variant === "secondary" && "bg-red-500/20 text-red-400 border border-red-500/30",
      )}
    >
      {icon}
      {children}
    </span>
  )
}

function ConnectedBadge({
  children,
  color,
}: {
  children: React.ReactNode
  color: "blue" | "purple" | "red"
}) {
  const colors = {
    blue: "bg-blue-500/20 text-blue-400 border-blue-500/40",
    purple: "bg-purple-500/20 text-purple-400 border-purple-500/40",
    red: "bg-red-500/20 text-red-400 border-red-500/40",
  }

  return (
    <div
      className={cn("inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-mono", colors[color])}
    >
      {children}
      <span className="size-2 rounded-full bg-green-500" />
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section className="relative py-20 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Your Unique Edge Card */}
          <FeatureCard className="row-span-1">
            <div className="border-b border-dashed border-border pb-3 mb-4">
              <h3 className="text-primary font-mono text-sm">Your Unique Edge</h3>
            </div>
            <p className="text-foreground/60 text-sm mb-6">
              Unlock ocean insights and advance your research with FloatChat
            </p>
            <div className="relative flex flex-col gap-3 pl-4">
              {/* Connection lines */}
              <div className="absolute left-0 top-4 bottom-4 w-px bg-border" />
              <div className="relative">
                <div className="absolute -left-4 top-1/2 w-4 h-px bg-border" />
                <ConnectedBadge color="blue">
                  <span className="text-blue-400">⚡</span> Argo Data
                </ConnectedBadge>
              </div>
              <div className="relative">
                <div className="absolute -left-4 top-1/2 w-4 h-px bg-border" />
                <ConnectedBadge color="purple">
                  <span>👤</span> Researcher
                </ConnectedBadge>
              </div>
              <div className="relative">
                <div className="absolute -left-4 top-1/2 w-4 h-px bg-border" />
                <ConnectedBadge color="red">
                  <span>🔷</span> Vector DB
                </ConnectedBadge>
              </div>
            </div>
          </FeatureCard>

          {/* Research Institutions Card */}
          <FeatureCard>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">▣</span>
              <span className="text-sm text-foreground/80 font-mono">Research Institutions</span>
              <span className="size-2 rounded-full bg-green-500" />
            </div>
            <div className="flex items-center gap-2 mb-6 pl-6">
              <span className="text-sm text-foreground/60 font-mono">Ocean Research Labs</span>
              <span className="size-2 rounded-full bg-green-500" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Tag>Marine Research Labs</Tag>
              <Tag>Environmental Monitoring▸</Tag>
              <Tag>Climate Tech</Tag>
              <Tag>Marine Data</Tag>
              <Tag icon={<span className="text-primary">▲</span>}>Argo Trajectory</Tag>
              <Tag>Coastal Management</Tag>
            </div>
          </FeatureCard>

          {/* Unlock Ocean Insights */}
          <FeatureCard className="md:col-span-2">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="h-16 mb-4">
                  <svg viewBox="0 0 200 60" className="w-48 h-full text-foreground/30">
                    <path
                      d="M0,30 Q25,10 50,30 T100,30 T150,30 T200,30"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl md:text-3xl font-sentient mb-3">Unlock Ocean Insights</h2>
                <p className="text-foreground/60 text-sm max-w-md">
                  Instantly explore ocean profiles, compare parameters, and generate visualizations with conversational
                  AI.
                </p>
              </div>
            </div>
          </FeatureCard>

          {/* Ocean Data Solutions Card */}
          <FeatureCard>
            <h3 className="text-xl font-sentient mb-2">Ocean Data Solutions</h3>
            <p className="text-foreground/60 text-sm mb-6">
              Your AI-powered gateway to exploring and visualizing marine data
            </p>
            <div className="bg-[#0d0d0d] border border-border rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-foreground/60 font-mono">See Growth</span>
              </div>
              <div className="flex gap-2 mb-4">
                <button className="text-xs bg-foreground/10 px-3 py-1 rounded font-mono">▣ Monthly Visits</button>
                <button className="text-xs text-foreground/40 px-3 py-1 rounded font-mono">○ Last 24hrs</button>
              </div>
              {/* Simple chart representation */}
              <div className="h-12 flex items-end gap-1">
                <div className="flex-1 bg-foreground/20 rounded-t h-[40%]" />
                <div className="flex-1 bg-foreground/20 rounded-t h-[60%]" />
                <div className="flex-1 bg-foreground/20 rounded-t h-[45%]" />
                <div className="flex-1 bg-foreground/20 rounded-t h-[80%]" />
                <div className="flex-1 bg-foreground/20 rounded-t h-[70%]" />
                <div className="flex-1 bg-foreground/20 rounded-t h-[90%]" />
                <div className="flex-1 bg-primary/60 rounded-t h-full" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary">⚡</span>
              <span className="text-sm font-mono">FloatChat</span>
              <span className="size-2 rounded-full bg-green-500" />
            </div>
            <div className="mt-4 bg-[#0d0d0d] border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-foreground/60">See Growth</span>
                <span className="text-foreground/40">^</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <Check className="size-3 text-primary" />
                  <span className="text-foreground/80">Explore Ocean Profiles</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Check className="size-3 text-primary" />
                  <span className="text-foreground/80">Compare Parameters Instantly</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Check className="size-3 text-primary" />
                  <span className="text-foreground/80">Generate Depth Visualizations</span>
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* Research Advancement Card */}
          <FeatureCard>
            <h3 className="text-xl font-sentient mb-2">Research Advancement</h3>
            <p className="text-foreground/60 text-sm mb-6">
              Accelerate discoveries with intuitive data access and visualization.
            </p>
            <div className="flex flex-wrap gap-2">
              <Tag icon={<span className="text-blue-400">▲</span>}>Argo Float Locations</Tag>
              <Tag icon={<span className="text-foreground/40">○</span>}>Last 24hrs</Tag>
              <Tag icon={<span className="text-green-400">↻</span>}>Retention</Tag>
              <Tag icon={<span className="text-purple-400">▲</span>}>Temp Data</Tag>
              <Tag icon={<span className="text-orange-400">✱</span>}>Analysis</Tag>
              <Tag icon={<span className="text-cyan-400">◇</span>}>Custom Trajectory</Tag>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center gap-2">
                <span className="text-primary">⚡</span>
                <span className="text-xs font-mono">FloatChat</span>
                <span className="size-2 rounded-full bg-green-500" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-400">▲</span>
                <span className="text-xs font-mono">RAG</span>
                <span className="size-2 rounded-full bg-green-500" />
              </div>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  )
}
