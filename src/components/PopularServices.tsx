import { 
  Building2, Plane, Hotel, Landmark, Wallet, TrendingUp, 
  Shield, DollarSign, Wrench, Calendar, Home, FileText,
  Car, Briefcase, GraduationCap, Heart, Package, Truck,
  Users, Camera, Music, Utensils
} from "lucide-react";

const PopularServices = () => {
  const services = [
    { name: "Company Formation", icon: Building2, link: "#" },
    { name: "Visit Visa", icon: Plane, link: "#" },
    { name: "Tourist Visa", icon: Plane, link: "#" },
    { name: "Hotel Bookings", icon: Hotel, link: "#" },
    { name: "Bank Account Opening", icon: Landmark, link: "#" },
    { name: "Salary Processing", icon: Wallet, link: "#" },
    { name: "Trade Transactions", icon: TrendingUp, link: "#" },
    { name: "Security Services", icon: Shield, link: "#" },
    { name: "Financial Advisory", icon: DollarSign, link: "#" },
    { name: "Maintenance Services", icon: Wrench, link: "#" },
    { name: "Event Management", icon: Calendar, link: "#" },
    { name: "Real Estate Buy", icon: Home, link: "#" },
    { name: "Real Estate Rent", icon: Home, link: "#" },
    { name: "Business License", icon: FileText, link: "#" },
    { name: "Car Rental", icon: Car, link: "#" },
    { name: "Corporate Training", icon: Briefcase, link: "#" },
    { name: "Education Services", icon: GraduationCap, link: "#" },
    { name: "Healthcare Services", icon: Heart, link: "#" },
    { name: "Courier Services", icon: Package, link: "#" },
    { name: "Moving & Logistics", icon: Truck, link: "#" },
    { name: "HR Consulting", icon: Users, link: "#" },
    { name: "Photography", icon: Camera, link: "#" },
    { name: "Entertainment", icon: Music, link: "#" },
    { name: "Catering Services", icon: Utensils, link: "#" },
  ];

  const pastelColors = [
    { bg: "bg-[hsl(var(--pastel-blue))]", text: "text-[hsl(var(--pastel-blue-foreground))]" },
    { bg: "bg-[hsl(var(--pastel-green))]", text: "text-[hsl(var(--pastel-green-foreground))]" },
    { bg: "bg-[hsl(var(--pastel-purple))]", text: "text-[hsl(var(--pastel-purple-foreground))]" },
    { bg: "bg-[hsl(var(--pastel-pink))]", text: "text-[hsl(var(--pastel-pink-foreground))]" },
    { bg: "bg-[hsl(var(--pastel-orange))]", text: "text-[hsl(var(--pastel-orange-foreground))]" },
    { bg: "bg-[hsl(var(--pastel-yellow))]", text: "text-[hsl(var(--pastel-yellow-foreground))]" },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Popular Services
          </h2>
          <p className="font-inter text-muted-foreground text-lg">
            Quick access to our most requested services across the UAE
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[120px]">
          {services.map((service, index) => {
            const Icon = service.icon;
            const color = pastelColors[index % pastelColors.length];
            
            // Create varied sizes for bento grid effect
            const isLarge = index % 7 === 0;
            const isMedium = index % 5 === 0 && !isLarge;
            
            return (
              <a
                key={index}
                href={service.link}
                className={`group p-4 rounded-xl ${color.bg} hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center gap-3 text-center hover:scale-105 ${
                  isLarge ? 'md:col-span-2 md:row-span-2' : isMedium ? 'md:col-span-2' : ''
                }`}
              >
                <div className={`w-12 h-12 rounded-full bg-white/50 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color.text}`} />
                </div>
                <span className={`font-inter text-sm font-semibold ${color.text}`}>
                  {service.name}
                </span>
              </a>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-inter font-semibold text-accent hover:underline"
          >
            View All Services
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PopularServices;
