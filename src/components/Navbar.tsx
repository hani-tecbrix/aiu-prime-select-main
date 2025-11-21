import { Link } from "react-router-dom";
import { ShoppingCart, User, Grid3x3, Search, SlidersHorizontal, MapPin, Tag, LogOut, Settings, ChevronDown, Check, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { categories as allCategories } from "@/data/mockData";
import { useState } from "react";

// Filter to show only active categories
const categories = allCategories.filter(cat => cat.isActive !== false);

const cities = [
  { value: "all", label: "All Cities (UAE)" },
  { value: "dubai", label: "Dubai" },
  { value: "abu-dhabi", label: "Abu Dhabi" },
  { value: "ras-al-khaimah", label: "Ras al Khaimah" },
  { value: "sharjah", label: "Sharjah" },
  { value: "fujairah", label: "Fujairah" },
  { value: "ajman", label: "Ajman" },
  { value: "umm-al-quwain", label: "Umm al Quwain" },
  { value: "al-ain", label: "Al Ain" },
];

const Navbar = () => {
  const { cart } = useCart();
  const { user, logout, switchRole } = useAuth();
  const [priceRange, setPriceRange] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedCity, setSelectedCity] = useState("dubai");
  const [notificationCount, setNotificationCount] = useState(3); // Mock notification count

  const handleLogout = () => {
    logout();
  };

  const handleRoleSwitch = () => {
    if (user) {
      const newRole = user.role === 'vendor' ? 'customer' : 'vendor';
      switchRole(newRole);
    }
  };

  return (
    <nav className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <img src="/logo_aid.png" alt="AID Logo" className="h-10 w-10" />
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold uppercase">Anything</span>
                    <span className="text-xs font-bold flex items-center space-x-2">
                      in {cities.find(c => c.value === selectedCity)?.label || "Dubai"}
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {cities.map((city, index) => (
                  <div key={city.value}>
                    <DropdownMenuItem 
                      onClick={() => setSelectedCity(city.value)}
                      className="cursor-pointer flex items-center justify-between"
                    >
                      <span className={city.value === selectedCity ? "font-bold" : ""}>
                        {city.label}
                      </span>
                      {city.value === selectedCity && (
                        <Check className="h-4 w-4 text-green-600 ml-2" />
                      )}
                    </DropdownMenuItem>
                    {index === 0 && <DropdownMenuSeparator />}
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            
          </div>

          {!user && (
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                About
              </Link>
              <Link to="/" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                Contact
              </Link>
            </div>
          )}

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* Notification Icon */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="h-5 w-5" />
                      {notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-semibold">
                          {notificationCount > 9 ? '9+' : notificationCount}
                        </span>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="p-2">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-sm">Notifications</h4>
                        <Button variant="ghost" size="sm" className="h-6 text-xs">
                          Mark all as read
                        </Button>
                      </div>
                      <div className="space-y-1 max-h-96 overflow-y-auto">
                        <div className="p-3 rounded-lg hover:bg-muted cursor-pointer">
                          <p className="text-sm font-medium">New service request received</p>
                          <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                        </div>
                        <div className="p-3 rounded-lg hover:bg-muted cursor-pointer">
                          <p className="text-sm font-medium">Payment received for Request #2</p>
                          <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                        </div>
                        <div className="p-3 rounded-lg hover:bg-muted cursor-pointer">
                          <p className="text-sm font-medium">Service request completed</p>
                          <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                        </div>
                      </div>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Profile Avatar */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => window.location.href = '/dashboard'}>
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleRoleSwitch}>
                      Switch to {user.role === 'vendor' ? 'Customer' : 'Vendor'}
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/cart">
                  <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {cart.length > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-semibold">
                        {cart.length}
                      </span>
                    )}
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
