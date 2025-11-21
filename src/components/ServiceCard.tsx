import { Star, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Service } from "@/types/service";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  service: Service;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-card border overflow-hidden hover:border-foreground transition-all duration-300">
      <Link to={`/service/${service.id}`}>
        <div className="aspect-[4/3] bg-secondary overflow-hidden">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <Link to={`/service/${service.id}`}>
              <h3 className="font-playfair text-xl font-semibold mb-1 group-hover:text-accent transition-colors">
                {service.name}
              </h3>
            </Link>
            <p className="font-inter text-sm text-muted-foreground mb-2">
              {service.provider}
            </p>
          </div>
        </div>

        <p className="font-inter text-sm text-muted-foreground mb-4 line-clamp-2">
          {service.shortDescription}
        </p>

        <div className="flex items-center space-x-4 mb-4 text-sm font-inter">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="font-medium">{service.rating}</span>
            <span className="text-muted-foreground">({service.reviews})</span>
          </div>
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{service.duration}</span>
          </div>
        </div>

        <div className="flex items-center space-x-1 mb-4 text-muted-foreground text-sm font-inter">
          <MapPin className="h-4 w-4" />
          <span>{service.area}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-playfair text-2xl font-bold">AED {service.price}</span>
          </div>
          <Button 
            onClick={() => addToCart(service)}
            size="sm"
            className="font-inter font-medium"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
