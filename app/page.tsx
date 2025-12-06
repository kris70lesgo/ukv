"use client"

import { Hero } from "@/components/hero"
import { HeroVideoSection } from "@/components/hero-video-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Leva } from "leva"

export default function Home() {
  return (
    <>
      <Hero />
      <HeroVideoSection />
      <TestimonialsSection />
      <Leva hidden />
    </>
  )
}
