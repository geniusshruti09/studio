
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
    image: "https://www.fertiglobal.com/wp-content/uploads/2020/07/Paddy-Rice.jpg",
    imageHint: "rice paddy",
    tip: "AI-driven suggestions for better yield",
    },
    {
    image: "https://www.cultyvate.com/wp-content/uploads/2023/02/Farmer-Empowered-with-mobile-tech.jpg",
    imageHint: "farmers smartphone",
    tip: "Connect with fellow farmers in your area",
    },
    {
    image: "https://www.foodformzansi.co.za/wp-content/uploads/2021/09/SustainableAgricultureTechnology-scaled-1-1140x570.jpg",
    imageHint: "AgriForecasts",
    tip: "Get 7-day price forecasts for your crops",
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
