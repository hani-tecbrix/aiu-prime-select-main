import { Link, useLocation } from "react-router-dom";
import { Menu, User, LogOut, Settings, Bell, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";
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
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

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

const Header = () => {
  const { user, logout, switchRole } = useAuth();
  const location = useLocation();
  const [selectedCity, setSelectedCity] = useState("dubai");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationCount] = useState(3); // Mock notification count
  
  // Only show sidebar trigger on dashboard (where SidebarProvider exists)
  const isOnDashboard = location.pathname === '/dashboard';
  const showSidebarTrigger = user?.role === 'admin' && isOnDashboard;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const handleRoleSwitch = () => {
    if (user) {
      const newRole = user.role === 'vendor' ? 'customer' : 'vendor';
      switchRole(newRole);
    }
  };

  // Mock notifications
  const notifications = [
    { id: '1', message: 'New service request received', time: '2 hours ago' },
    { id: '2', message: 'Payment received for LLC Formation', time: '5 hours ago' },
    { id: '3', message: 'Service request completed', time: '1 day ago' },
  ];

  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Mobile: Hamburger Menu */}
          <div className="flex items-center md:hidden">
            {showSidebarTrigger ? (
              <SidebarTrigger className="md:hidden" />
            ) : (
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {!user ? (
                    <>
                      <Link to="/" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                        Home
                      </Link>
                      <Link to="/services" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                        Services
                      </Link>
                      <Link to="/" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                        About
                      </Link>
                      <Link to="/" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                        Contact
                      </Link>
                      <Link to="/login" className="block" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full">Login</Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                        Dashboard
                      </Link>
                      <div className="pt-4 border-t">
                        <div className="text-sm font-medium mb-2">{user.name}</div>
                        <div className="text-xs text-muted-foreground mb-4">{user.email}</div>
                        {(user.role === 'vendor' || user.role === 'customer') && (
                          <Button variant="outline" size="sm" className="w-full mb-2" onClick={handleRoleSwitch}>
                            Switch to {user.role === 'vendor' ? 'Customer' : 'Vendor'}
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="w-full mb-2">
                          <Settings className="h-4 w-4 mr-2" />
                          Settings
                        </Button>
                        <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
                          <LogOut className="h-4 w-4 mr-2" />
                          Logout
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
            )}
          </div>

          {/* Desktop: Sidebar Trigger for Admin */}
          {showSidebarTrigger && (
            <div className="hidden md:flex items-center">
              <SidebarTrigger />
            </div>
          )}

          {/* Logo - Centered on mobile, left on desktop */}
          <div className="flex items-center space-x-4 flex-1 md:flex-none justify-center md:justify-start">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <img src="/logo_aid.png" alt="AID Logo" className="h-10 w-10" />
                  <div className="hidden md:flex items-center space-x-2">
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

          {/* Desktop Navigation - Public */}
          {!user && (
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/services" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                Services
              </Link>
              <Link to="/" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                About
              </Link>
              <Link to="/" className="text-sm font-inter font-medium hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* Desktop: Dashboard Link */}
                <Link to="/dashboard" className="hidden md:block">
                  <Button variant="ghost" size="sm">
                    Dashboard
                  </Button>
                </Link>

                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="h-5 w-5" />
                      {notificationCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                          {notificationCount}
                        </Badge>
                      )}
                      <span className="sr-only">Notifications</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="p-2">
                      <div className="text-sm font-semibold mb-2">Notifications</div>
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className="p-2 rounded-md hover:bg-muted cursor-pointer"
                          >
                            <div className="text-sm">{notification.message}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {notification.time}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* User Avatar Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="hidden md:flex">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5" />
                      </div>
                      <span className="sr-only">User menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5">
                      <div className="text-sm font-medium">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.email}</div>
                    </div>
                    <DropdownMenuSeparator />
                    {(user.role === 'vendor' || user.role === 'customer') && (
                      <DropdownMenuItem onClick={handleRoleSwitch}>
                        Switch to {user.role === 'vendor' ? 'Customer' : 'Vendor'}
                      </DropdownMenuItem>
                    )}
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

                {/* Mobile: Avatar + Notification */}
                <div className="flex items-center gap-2 md:hidden">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-5 w-5" />
                        {notificationCount > 0 && (
                          <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs">
                            {notificationCount}
                          </Badge>
                        )}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80">
                      <div className="p-2">
                        <div className="text-sm font-semibold mb-2">Notifications</div>
                        <div className="space-y-2 max-h-96 overflow-y-auto">
                          {notifications.map((notification) => (
                            <div
                              key={notification.id}
                              className="p-2 rounded-md hover:bg-muted cursor-pointer"
                            >
                              <div className="text-sm">{notification.message}</div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {notification.time}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-5 w-5" />
                        </div>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="px-2 py-1.5">
                        <div className="text-sm font-medium">{user.name}</div>
                        <div className="text-xs text-muted-foreground">{user.email}</div>
                      </div>
                      <DropdownMenuSeparator />
                      {(user.role === 'vendor' || user.role === 'customer') && (
                        <DropdownMenuItem onClick={handleRoleSwitch}>
                          Switch to {user.role === 'vendor' ? 'Customer' : 'Vendor'}
                        </DropdownMenuItem>
                      )}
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
                </div>
              </>
            ) : (
              <>
                {/* Public: Login Button */}
                <Link to="/login" className="hidden md:block">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                {/* Mobile: Sign In Button */}
                <Link to="/login" className="md:hidden">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

