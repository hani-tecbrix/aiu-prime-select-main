import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Eye, Grid3x3, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { services, categories as allCategories } from '@/data/mockData';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';

// Filter to show only active categories
const categories = allCategories.filter(cat => cat.isActive !== false);

interface ServicesListingProps {
  showHeader?: boolean;
}

const ServicesListing = ({ showHeader = true }: ServicesListingProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { addToCart } = useCart();
  const { toast } = useToast();

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesPrice = priceRange === 'all' ||
      (priceRange === 'budget' && service.price < 500) ||
      (priceRange === 'mid' && service.price >= 500 && service.price <= 2000) ||
      (priceRange === 'premium' && service.price > 2000);
    const matchesLocation = selectedLocation === 'all' || service.area.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesCategory && matchesPrice && matchesLocation;
  });

  return (
    <Card>
      {showHeader && (
        <CardHeader>
          <CardTitle>Browse Services</CardTitle>
          <CardDescription>
            Browse services by category or keyword. View service offerings, pricing, and required documents.
          </CardDescription>
        </CardHeader>
      )}
      <CardContent>
        {/* Search and Filters - Single Row on Large Screens */}
        <div className="mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2 lg:gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="budget">Budget (Below AED 500)</SelectItem>
                  <SelectItem value="mid">Mid-range (AED 500-2000)</SelectItem>
                  <SelectItem value="premium">Premium (Above AED 2000)</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="dubai">Dubai</SelectItem>
                  <SelectItem value="abudhabi">Abu Dhabi</SelectItem>
                  <SelectItem value="sharjah">Sharjah</SelectItem>
                  <SelectItem value="ajman">Ajman</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-1 border rounded-md p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="h-8 w-8 p-0"
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="h-8 w-8 p-0"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Services Display */}
        {viewMode === 'grid' ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <Card key={service.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="space-y-3">
                  <div className="aspect-video bg-muted rounded-md overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.shortDescription}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-green-600">AED {service.price.toLocaleString()}</p>
                      <Badge variant="secondary">{service.duration}</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/service/${service.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </Link>
                      <Button size="sm" onClick={() => {
                        addToCart(service);
                        toast({
                          title: "Service Added to Cart",
                          description: `${service.name} has been added to your cart.`,
                        });
                      }}>
                        <Plus className="h-4 w-4 mr-1" />
                        Submit Request
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredServices.map((service) => (
              <Card key={service.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="w-32 h-24 bg-muted rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.shortDescription}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-green-600">AED {service.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{service.duration}</Badge>
                        <Badge variant="outline">{service.area}</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/service/${service.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </Link>
                      <Button size="sm" onClick={() => {
                        addToCart(service);
                        toast({
                          title: "Service Added to Cart",
                          description: `${service.name} has been added to your cart.`,
                        });
                      }}>
                        <Plus className="h-4 w-4 mr-1" />
                        Send Request
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {filteredServices.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No services found matching your criteria.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ServicesListing;

