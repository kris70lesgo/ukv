import { cn } from "@/lib/utils"

const logos = [
  { name: "Asterisk", icon: "✳" },
  { name: "Eooks", icon: "E" },
  { name: "Opal", icon: "◎" },
  { name: "Dune", icon: "◐" },
  { name: "Oasis", icon: null },
]

export function LogoBar({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-8 md:gap-16 flex-wrap", className)}>
      {logos.map((logo) => (
        <div key={logo.name} className="flex items-center gap-2 text-foreground/60 font-mono text-sm md:text-base">
          {logo.icon && <span className="text-lg">{logo.icon}</span>}
          <span className={logo.name === "Oasis" ? "text-xl font-sentient" : ""}>{logo.name}</span>
        </div>
      ))}
    </div>
  )
}
