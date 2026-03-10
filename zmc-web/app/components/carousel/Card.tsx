
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from "@/components/ui/carousel"
  
  import { Card, CardContent } from "@/components/ui/card"
  
  export default function ProductCarousel() {
    return (
      <Carousel className="w-full max-w-4xl">
        <CarouselContent>
  
          {[1,2,3,4,5].map((item) => (
            <CarouselItem key={item} className="md:basis-1/2 lg:basis-1/3">
              <Card>
                <CardContent className="flex items-center justify-center h-40">
                  Product {item}
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    )
  }

  