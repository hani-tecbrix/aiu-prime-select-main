import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { Search, Plus, Eye, CreditCard, Clock, CheckCircle, Grid3x3, List, Filter, Package, ClipboardList, DollarSign, User, Mail, Phone, MapPin, Calendar, Save, Trash2, Minus, ShoppingCart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ServiceRequest } from '@/types/service';
import { services, categories as allCategories } from '@/data/mockData';
import { useCart } from '@/context/CartContext';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useToast } from '@/hooks/use-toast';

// Filter to show only active categories to customers
const categories = allCategories.filter(cat => cat.isActive !== false);

interface CustomerDashboardProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

const CustomerDashboard = ({ activeTab, onTabChange }: CustomerDashboardProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [requestStatusFilter, setRequestStatusFilter] = useState<string>('all');
  const [requestSearchFilter, setRequestSearchFilter] = useState<string>('');
  const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();
  const { toast } = useToast();
  const { user } = useAuth();

  // Mock data - in real app, this would come from API
  const mockRequests: ServiceRequest[] = [
    {
      id: '1',
      customerId: '2',
      vendorId: '1',
      serviceId: '1',
      status: 'pending',
      details: 'Need LLC formation for my tech startup',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
      price: 12500,
    },
    {
      id: '2',
      customerId: '2',
      vendorId: '1',
      serviceId: '3',
      status: 'completed',
      details: '30-day tourist visa for business trip',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-14',
      price: 450,
    },
  ];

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressSteps = () => [
    { label: 'Submitted', status: 'pending' },
    { label: 'Under Review', status: 'accepted' },
    { label: 'Assigned', status: 'assigned' },
    { label: 'In Progress', status: 'in_progress' },
    { label: 'Completed', status: 'completed' }
  ];

  const getCurrentStepIndex = (status: string) => {
    const steps = getProgressSteps();
    const currentStep = steps.find(step => step.status === status);
    return currentStep ? steps.indexOf(currentStep) : 0;
  };

  const getProgressPercentage = (status: string) => {
    const steps = getProgressSteps();
    const currentIndex = getCurrentStepIndex(status);
    return Math.round(((currentIndex + 1) / steps.length) * 100);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto">
      <Tabs value={activeTab} onValueChange={onTabChange} className="space-y-4">

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="relative border-l-4 border-purple-500 bg-gradient-to-bl from-purple-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockRequests.length}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  All time requests
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="relative border-l-4 border-green-500 bg-gradient-to-bl from-green-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {mockRequests.filter(r => r.status === 'completed').length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Successfully completed
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="relative border-l-4 border-blue-500 bg-gradient-to-bl from-blue-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  AED {mockRequests.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.price, 0).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  On completed services
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest service requests and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRequests.slice(0, 5).map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium">Request #{request.id}</p>
                      <p className="text-sm text-muted-foreground">{request.details}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(request.status)}>
                        {request.status.replace('_', ' ')}
                      </Badge>
                      <span className="font-semibold text-green-600">
                        AED {request.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="browse" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Browse Services</CardTitle>
              <CardDescription>
                Browse services by category or keyword. View service offerings, pricing, and required documents.
              </CardDescription>
            </CardHeader>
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
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Requests</CardTitle>
              <CardDescription>
                Track your service requests and their progress from submission to completion.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="mb-6 space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by request ID, details..."
                      value={requestSearchFilter}
                      onChange={(e) => setRequestSearchFilter(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={requestStatusFilter} onValueChange={setRequestStatusFilter}>
                    <SelectTrigger className="w-full md:w-[180px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="accepted">Accepted</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Service Details</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockRequests
                      .filter((request) => {
                        const matchesSearch = requestSearchFilter === '' || 
                          request.id.toLowerCase().includes(requestSearchFilter.toLowerCase()) ||
                          request.details.toLowerCase().includes(requestSearchFilter.toLowerCase());
                        const matchesStatus = requestStatusFilter === 'all' || request.status === requestStatusFilter;
                        return matchesSearch && matchesStatus;
                      })
                      .map((request) => (
                        <TableRow key={request.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">#{request.id}</TableCell>
                          <TableCell>
                            <div className="max-w-[250px]">
                              <p className="text-sm font-medium">{request.details}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(request.status)}>
                              {request.status.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-blue-600 h-1.5 rounded-full transition-all"
                                  style={{ width: `${getProgressPercentage(request.status)}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-muted-foreground">{getProgressPercentage(request.status)}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {new Date(request.createdAt).toLocaleDateString()}
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold text-green-600">
                            AED {request.price.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="outline" onClick={() => setSelectedRequest(request)}>
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
                {mockRequests.filter((request) => {
                  const matchesSearch = requestSearchFilter === '' || 
                    request.id.toLowerCase().includes(requestSearchFilter.toLowerCase()) ||
                    request.details.toLowerCase().includes(requestSearchFilter.toLowerCase());
                  const matchesStatus = requestStatusFilter === 'all' || request.status === requestStatusFilter;
                  return matchesSearch && matchesStatus;
                }).length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No requests found matching your filters.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>
                View your payment history and transaction details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Payment Method</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Invoice</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <p className="font-medium">LLC Formation Service</p>
                          <p className="text-xs text-muted-foreground">Request #1</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Card</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">Jan 15, 2024</div>
                      </TableCell>
                      <TableCell className="font-semibold text-green-600">
                        AED 12,500
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">Paid</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <p className="font-medium">Tourist Visa</p>
                          <p className="text-xs text-muted-foreground">Request #2</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Card</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">Jan 10, 2024</div>
                      </TableCell>
                      <TableCell className="font-semibold text-green-600">
                        AED 450
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">Paid</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cart" className="space-y-4">
          {cart.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
                <CardTitle className="mb-2">Your Cart is Empty</CardTitle>
                <CardDescription className="mb-6">Start adding services to your cart</CardDescription>
                <Button onClick={() => onTabChange('browse')}>
                  <Package className="h-4 w-4 mr-2" />
                  Browse Services
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item) => (
                  <Card key={item.id} className="p-6">
                    <div className="flex gap-6">
                      <div className="w-32 h-32 bg-muted rounded-md flex-shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-semibold mb-1">
                              {item.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">{item.provider}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              removeFromCart(item.id);
                              toast({
                                title: "Item Removed",
                                description: `${item.name} has been removed from your cart.`,
                              });
                            }}
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4">{item.shortDescription}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => {
                                if (item.quantity > 1) {
                                  updateQuantity(item.id, item.quantity - 1);
                                } else {
                                  removeFromCart(item.id);
                                }
                              }}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-semibold w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">
                              AED {(item.price * item.quantity).toLocaleString()}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-muted-foreground">
                                AED {item.price.toLocaleString()} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="lg:col-span-1">
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span className="font-semibold">AED {total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Service Fee</span>
                          <span className="font-semibold">AED 0</span>
                        </div>
                        <div className="border-t pt-3 flex justify-between">
                          <span className="font-semibold">Total</span>
                          <span className="text-2xl font-bold text-green-600">AED {total.toLocaleString()}</span>
                        </div>
                      </div>

                      <Link to="/checkout" className="block">
                        <Button size="lg" className="w-full font-semibold">
                          Proceed to Checkout
                        </Button>
                      </Link>

                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => onTabChange('browse')}
                      >
                        Continue Shopping
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>Manage your account information and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 pb-4 border-b">
                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{user?.name || 'Customer'}</h3>
                      <p className="text-sm text-muted-foreground">{user?.email || 'customer@example.com'}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue={user?.name || ''} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <Input id="email" type="email" defaultValue={user?.email || ''} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <Input id="phone" type="tel" placeholder="+971 XX XXX XXXX" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <Select defaultValue="dubai">
                          <SelectTrigger>
                            <SelectValue placeholder="Select location" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="dubai">Dubai</SelectItem>
                            <SelectItem value="abu-dhabi">Abu Dhabi</SelectItem>
                            <SelectItem value="sharjah">Sharjah</SelectItem>
                            <SelectItem value="ajman">Ajman</SelectItem>
                            <SelectItem value="ras-al-khaimah">Ras al Khaimah</SelectItem>
                            <SelectItem value="fujairah">Fujairah</SelectItem>
                            <SelectItem value="umm-al-quwain">Umm al Quwain</SelectItem>
                            <SelectItem value="al-ain">Al Ain</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea 
                      id="bio" 
                      placeholder="Tell us about yourself..."
                      rows={4}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="outline">Cancel</Button>
                  <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>

    {/* Request Details Sheet */}
    <Sheet open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Request Details</SheetTitle>
            <SheetDescription>
              Track the progress and details of your service request.
            </SheetDescription>
          </SheetHeader>

          {selectedRequest && (
            <div className="space-y-6 mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Request #{selectedRequest.id}</h3>
                  <Badge className={getStatusColor(selectedRequest.status)}>
                    {selectedRequest.status.replace('_', ' ')}
                  </Badge>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Service Details</h4>
                  <p className="text-sm text-muted-foreground">{selectedRequest.details}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="font-semibold text-green-600">AED {selectedRequest.price.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p className="font-medium">{new Date(selectedRequest.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Progress Visualization */}
              <div className="space-y-4">
                <h4 className="font-medium">Progress Tracking</h4>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">{getProgressPercentage(selectedRequest.status)}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-900 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${getProgressPercentage(selectedRequest.status)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-4">
                  {getProgressSteps().map((step, index) => {
                    const isCompleted = index < getCurrentStepIndex(selectedRequest.status);
                    const isCurrent = index === getCurrentStepIndex(selectedRequest.status);

                    return (
                      <div key={step.label} className="flex items-start space-x-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          isCompleted
                            ? 'bg-green-500 text-white'
                            : isCurrent
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {isCompleted ? '✓' : index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            isCompleted
                              ? 'text-green-700'
                              : isCurrent
                              ? 'text-blue-700'
                              : 'text-gray-500'
                          }`}>
                            {step.label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {isCompleted && 'Completed'}
                            {isCurrent && 'In Progress'}
                            {!isCompleted && !isCurrent && 'Pending'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Real-time Updates */}
              <div className="space-y-4">
                <h4 className="font-medium">Recent Updates</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium">Request Submitted</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(selectedRequest.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {selectedRequest.status !== 'pending' && (
                    <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium">Request Accepted</p>
                        <p className="text-xs text-muted-foreground">
                          Your request has been accepted and is being processed.
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedRequest.status === 'completed' && (
                    <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium">Service Completed</p>
                        <p className="text-xs text-muted-foreground">
                          Your service has been successfully completed.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1">
                  Contact Support
                </Button>
                <Button className="flex-1">
                  Download Documents
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default CustomerDashboard;
