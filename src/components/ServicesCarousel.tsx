import { services } from "@/data/mockData";
import ServiceCard from "./ServiceCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const ServicesCarousel = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold mb-3">Popular Services</h2>
          <p className="font-inter text-muted-foreground">
            Trending services in your area
          </p>
        </div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-4">
            {services.slice(0, 8).map((service) => (
              <CarouselItem key={service.id} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <ServiceCard service={service} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default ServicesCarousel;
