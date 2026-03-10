"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { images } from "@/lib/utils";

export default function BackgroundCarousel() {
  return (
    <div className="absolute inset-0 -z-10">
      <Carousel
      plugins={[
        Autoplay({
            delay: 3000
        }),
      ]}
      opts={{ loop: true }}>
        <CarouselContent>
          {images.map((src, i) => (
            <CarouselItem key={i}>
              <div
                className="h-screen w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${src})` }}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
