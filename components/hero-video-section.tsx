"use client"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"

export function HeroVideoSection() {
  return (
    <section className="w-full px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <HeroVideoDialog
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
          thumbnailSrc="/professional-video-thumbnail.jpg"
          thumbnailAlt="Hero Video"
        />
      </div>
    </section>
  )
}
