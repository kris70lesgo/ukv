import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { Pill } from "./pill"

interface Testimonial {
  quote: string
  rating: number
  name: string
  company: string
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    quote: "Highly intuitive and polished. It's everything we needed and more!",
    rating: 5.0,
    name: "Alex Jonas",
    company: "JS Marketing",
    avatar: "/professional-man-headshot.png",
  },
  {
    quote: "This is truly incredible and have saved us countless hours!",
    rating: 5.0,
    name: "John Robert",
    company: "SM Strategy",
    avatar: "/professional-woman-headshot.png",
  },
  {
    quote: "Pure brilliance! This has streamlined our workflow massively.",
    rating: 4.8,
    name: "Maggie Hue",
    company: "BS Growth Ceo",
    avatar: "/professional-asian-woman-headshot.jpg",
  },
  {
    quote: "A top-notch solution! It's been transformative for our entire team.",
    rating: 5.0,
    name: "Tappo kao",
    company: "PQ Marketing",
    avatar: "/professional-man-with-glasses-headshot.jpg",
  },
  {
    quote: "Amazing product! It's made our processes seamless and effective.",
    rating: 5.0,
    name: "jack hanma",
    company: "JK Finance",
    avatar: "/professional-businessman-headshot.png",
  },
  {
    quote: "Incredible design and functionality! This has exceeded our expectations.",
    rating: 5.0,
    name: "John Robert",
    company: "JO Strategy",
    avatar: "/professional-young-man-headshot.jpg",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-sm font-mono text-foreground/80">{rating.toFixed(1)}</span>
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "size-3",
              i < Math.floor(rating) ? "fill-primary text-primary" : "fill-foreground/20 text-foreground/20",
            )}
          />
        ))}
      </div>
    </div>
  )
}

function PuzzleDecoration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-10 text-foreground/10", className)} fill="currentColor">
      <path d="M20 0h20v20h-5c0-2.8-2.2-5-5-5s-5 2.2-5 5H20V0z" />
      <path d="M0 20h5c0 2.8 2.2 5 5 5s5-2.2 5-5h5v20H0V20z" />
    </svg>
  )
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="relative bg-[#0a0a12] border border-border/50 rounded-xl p-5 group hover:border-primary/30 transition-colors">
      {/* Decorative puzzle pieces */}
      <PuzzleDecoration className="absolute top-3 left-3" />
      <PuzzleDecoration className="absolute bottom-3 right-3 rotate-180" />

      <div className="relative">
        <p className="text-sm text-foreground/90 mb-4 leading-relaxed">{testimonial.quote}</p>
        <StarRating rating={testimonial.rating} />
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border/30">
          <Avatar className="size-9">
            <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
            <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
            <p className="text-xs text-foreground/50">{testimonial.company}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="relative py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Pill className="mb-6">WALL OF LOVE</Pill>
          <h2 className="text-4xl md:text-5xl font-sentient mb-4">Loved by thinkers</h2>
          <p className="text-foreground/50 text-sm font-mono">Here's what people worldwide are saying about us</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-3 mt-12">
          <div className="flex -space-x-2">
            {[...Array(4)].map((_, i) => (
              <Avatar key={i} className="size-8 border-2 border-background">
                <AvatarImage
                  src={`/diverse-group.png?height=32&width=32&query=person ${i + 1} headshot`}
                  alt={`User ${i + 1}`}
                />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <p className="text-sm text-foreground/60 font-mono">
            Join <span className="text-foreground font-medium">1,000 +</span> other loving customers
          </p>
        </div>
      </div>
    </section>
  )
}
