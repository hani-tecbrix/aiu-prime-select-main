import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import heroDubai from "@/assets/hero-dubai.jpg";

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative bg-foreground text-background overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroDubai} 
          alt="Dubai skyline" 
          className="w-full h-full object-cover opacity-40"
        />
        
      </div>
      
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="font-inter text-sm uppercase tracking-wider px-4 py-2 bg-accent text-accent-foreground">
              Anything in Dubai
            </span>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight">
            All Services of UAE
            <br />
            <span className="text-green-500">One Platform</span>
            <br />
            Endless Possibilities
          </h1>
          
          <p className="font-inter text-lg md:text-xl text-background/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you're a business or an individual, access premium services across the Emirates—from company formation to visa processing, real estate to hospitality. Seamless. Professional. Delivered.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <div className="relative flex items-center bg-background rounded-sm overflow-hidden shadow-2xl">
              <Search className="absolute left-6 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for services... (e.g., Company Formation, Visa, Hotels)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 pr-36 h-16 border-0 font-inter text-foreground bg-background focus-visible:ring-0"
              />
              <Button className="absolute right-2 h-12 px-8 font-inter font-semibold">
                Search
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-4 mt-6 font-inter text-sm text-background/80">
              <span>Popular:</span>
              <button className="hover:text-accent transition-colors">Company Setup</button>
              <span>•</span>
              <button className="hover:text-accent transition-colors">Tourist Visa</button>
              <span>•</span>
              <button className="hover:text-accent transition-colors">Banking</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
