
"use client"

import * as React from "react"
import Image from 'next/image';
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const carouselItems = [
  {
    image: "https://picsum.photos/seed/farmer/1200/400",
    imageHint: "farmer in field",
    tip: "Grow smarter with AI crop insights",
  },
  {
    image: "https://picsum.photos/seed/harvest/1200/400",
    imageHint: "crop harvest",
    tip: "Check today’s mandi price trends",
  },
  {
    image: "https://picsum.photos/seed/irrigation/1200/400",
    imageHint: "irrigation system",
    tip: "Your farm’s weather forecast is ready",
  },
];

export default function DashboardCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 3500, stopOnInteraction: true })
  )

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      opts={{ loop: true }}
    >
      <CarouselContent>
        {carouselItems.map((item, index) => (
          <CarouselItem key={index}>
            <div className="relative aspect-[3/1] w-full h-full overflow-hidden rounded-lg">
              <Image
                src={item.image}
                alt={item.tip}
                data-ai-hint={item.imageHint}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h2 className="text-2xl md:text-4xl font-bold text-white text-center p-4">
                  {item.tip}
                </h2>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:flex" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex" />
    </Carousel>
  )
}
