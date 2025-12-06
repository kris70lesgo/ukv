import Link from "next/link"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"

export const Header = () => {
  return (
    <div className="fixed z-50 top-0 left-0 w-full">
      {/* Blur overlay with gradient fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-transparent backdrop-blur-xl pointer-events-none" />

      <header className="relative flex items-center justify-between container pt-2 md:pt-3 pb-3">
        <Link href="/">
          <Logo className="w-[80px] md:w-[100px]" />
        </Link>
        <nav className="flex max-lg:hidden absolute left-1/2 -translate-x-1/2 items-center justify-center gap-x-10">
          {["About", "Portfolio", "Insights", "Contact"].map((item) => (
            <Link
              className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
              href={`#${item.toLowerCase()}`}
              key={item}
            >
              {item}
            </Link>
          ))}
        </nav>
        <Link
          className="uppercase max-lg:hidden transition-colors ease-out duration-150 font-mono text-primary hover:text-primary/80"
          href="/#sign-in"
        >
          Sign In
        </Link>
        <MobileMenu />
      </header>
    </div>
  )
}
