import { categories as allCategories } from "@/data/mockData";
import { 
  Building2,
  Plane,
  Hotel,
  Landmark,
  Wallet,
  TrendingUp,
  Shield,
  DollarSign,
  Wrench,
  Calendar,
  Home
} from "lucide-react";

const iconMap: Record<string, any> = {
  Building2,
  Plane,
  Hotel,
  Landmark,
  Wallet,
  TrendingUp,
  Shield,
  DollarSign,
  Wrench,
  Calendar,
  Home,
};

// Filter to show only active categories
const categories = allCategories.filter(cat => cat.isActive !== false);

const CategoryGrid = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold mb-3">Browse by Category</h2>
          <p className="font-inter text-muted-foreground">
            Discover our curated selection of premium services
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <button
                key={category.id}
                className="group p-6 bg-card border hover:border-foreground transition-all duration-300 flex flex-col items-center space-y-3"
              >
                <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="text-center">
                  <h3 className="font-inter font-semibold text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} services</p>
                </div>
              </button>
            );
          })}
          
          <button className="group p-6 bg-accent text-accent-foreground border border-accent hover:bg-accent/90 transition-all duration-300 flex flex-col items-center justify-center space-y-3">
            <div className="h-16 w-16 rounded-full bg-accent-foreground/10 flex items-center justify-center">
              <span className="font-playfair text-2xl font-bold">+</span>
            </div>
            <div className="text-center">
              <h3 className="font-inter font-semibold text-sm">View All</h3>
              <p className="text-xs opacity-80">Explore More</p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
