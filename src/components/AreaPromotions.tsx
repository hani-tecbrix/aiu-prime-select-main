import { areaPromotions } from "@/data/mockData";
import { MapPin, Tag, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const AreaPromotions = () => {
  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Promo code copied!", {
      description: `Use code ${code} at checkout`,
    });
  };

  return (
    <section className="py-20 bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-inter text-xs uppercase tracking-widest px-4 py-2 bg-accent text-accent-foreground">
              Location-Based Offers
            </span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Area Promotions
          </h2>
          <p className="font-inter text-background/80 text-lg max-w-2xl mx-auto">
            Exclusive deals tailored to your location across the UAE's premium districts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areaPromotions.map((promo, index) => (
            <div
              key={index}
              className="group bg-background/5 backdrop-blur-sm border border-background/20 p-8 hover:bg-background/10 hover:border-accent/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  <h3 className="font-inter font-semibold text-lg">{promo.area}</h3>
                </div>
                <div className="bg-accent text-accent-foreground px-4 py-2 font-playfair text-xl font-bold">
                  {promo.discount}
                </div>
              </div>
              
              <h4 className="font-playfair text-2xl font-bold mb-2">
                {promo.service}
              </h4>
              
              <p className="font-inter text-sm text-background/70 mb-6">
                {promo.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-background/20">
                <div className="flex items-center space-x-2 text-sm text-background/70 font-inter">
                  <Tag className="h-4 w-4" />
                  <span>{promo.validUntil}</span>
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyCode(promo.code)}
                  className="bg-transparent border-background/30 text-background hover:bg-accent hover:text-accent-foreground hover:border-accent group-hover:border-accent/50"
                >
                  <Copy className="h-3 w-3 mr-2" />
                  {promo.code}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreaPromotions;
