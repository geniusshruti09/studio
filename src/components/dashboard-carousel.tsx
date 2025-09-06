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
    image: "https://placehold.co/1200x400/8B4513/FFFFFF/png?text=Rice+Field",
    imageHint: "rice field",
    tip: "Grow smarter with AI crop insights",
  },
  {
    image: "https://placehold.co/1200x400/228B22/FFFFFF/png?text=Wheat+Field",
    imageHint: "wheat field",
    tip: "Check today’s mandi price trends",
  },
  {
    image: "https://placehold.co/1200x400/556B2F/FFFFFF/png?text=Vegetable+Farming",
    imageHint: "vegetable farming",
    tip: "Your farm’s weather forecast is ready",
  },
  {
    image: "https://placehold.co/1200x400/808000/FFFFFF/png?text=Corn+Field",
    imageHint: "corn field",
    tip: "Corn crop health insights",
  },
  {
    image: "https://placehold.co/1200x400/CD853F/FFFFFF/png?text=Fruit+Orchard",
    imageHint: "fruit orchard",
    tip: "Monitor your orchard yields",
  },
  {
    image: "https://placehold.co/1200x400/6B8E23/FFFFFF/png?text=Tractor+Plowing",
    imageHint: "tractor plowing field",
    tip: "Smart farm machinery alerts",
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
                <h2 className="text-2xl md:text-3xl font-bold text-white text-center p-4">
                  {item.tip}
                </h2>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  )
}
