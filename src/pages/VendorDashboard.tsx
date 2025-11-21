import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Plus, Eye, Check, X, Upload, DollarSign, Save, FileText, Calendar, MapPin, Package, ClipboardList, Truck, CreditCard, Filter, Search, MoreVertical, MessageSquare, Download, User, Mail, Phone, Building2, TrendingUp, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceRequest, Service } from '@/types/service';
import { categories as allCategories, mockUsers, services } from '@/data/mockData';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

// Filter to show only active categories to vendors
const categories = allCategories.filter(cat => cat.isActive !== false);

interface VendorDashboardProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

const VendorDashboard = ({ activeTab, onTabChange }: VendorDashboardProps) => {
  const [isNewServiceOpen, setIsNewServiceOpen] = useState(false);
  const [newService, setNewService] = useState<Partial<Service>>({
    name: '',
    category: '',
    description: '',
    shortDescription: '',
    price: 0,
    duration: '',
    provider: 'Your Company',
    area: '',
    image: '/placeholder.svg',
    features: [],
  });
  const [featureInput, setFeatureInput] = useState('');

  // Mock data - in real app, this would come from API
  const mockServices: Service[] = [
    {
      id: '1',
      name: 'LLC Company Formation',
      category: 'company',
      description: 'Complete LLC company formation package including trade license, initial approval, memorandum of association, and all government fees.',
      shortDescription: 'Full LLC setup with trade license and documentation',
      price: 12500,
      duration: '7-10 days',
      rating: 4.9,
      reviews: 156,
      provider: 'Your Company',
      image: '/src/assets/company-formation.jpg',
      area: 'Dubai Marina',
      featured: true,
    },
    {
      id: '2',
      name: '30-Day Tourist Visa',
      category: 'visa',
      description: 'Single-entry tourist visa valid for 30 days. Fast processing with 48-hour approval guarantee.',
      shortDescription: '30-day single-entry tourist visa with insurance',
      price: 450,
      duration: '2-3 days',
      rating: 4.8,
      reviews: 98,
      provider: 'Your Company',
      image: '/placeholder.svg',
      area: 'Dubai',
    },
  ];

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
      attachments: ['passport_copy.pdf', 'business_plan.docx', 'admin_requirements.pdf'],
    },
    {
      id: '2',
      customerId: '2',
      vendorId: '1',
      serviceId: '3',
      status: 'accepted',
      details: '30-day tourist visa for business trip',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-12',
      price: 450,
      attachments: ['passport_scan.jpg', 'flight_itinerary.pdf'],
    },
    {
      id: '3',
      customerId: '2',
      vendorId: '1',
      serviceId: '1',
      status: 'in_progress',
      details: 'LLC company formation in progress',
      createdAt: '2024-01-08',
      updatedAt: '2024-01-16',
      price: 12500,
      attachments: ['trade_license_draft.pdf'],
    },
    {
      id: '4',
      customerId: '2',
      vendorId: '1',
      serviceId: '3',
      status: 'completed',
      details: 'Tourist visa completed successfully',
      createdAt: '2024-01-05',
      updatedAt: '2024-01-14',
      price: 450,
    },
  ];

  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [selectedRequestDetails, setSelectedRequestDetails] = useState<ServiceRequest | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [requestDetailTab, setRequestDetailTab] = useState<string>('customer');
  const { user } = useAuth();
  const { toast } = useToast();

  // Mock customer addresses - in real app, this would come from API
  const customerAddresses: Record<string, string> = {
    '2': 'Business Bay, Dubai, UAE, PO Box 12345',
  };

  // Mock notes - in real app, this would come from API
  const requestNotesData: Record<string, { customerNotes?: string; adminNotes?: string }> = {
    '1': {
      customerNotes: 'Please ensure all documents are processed quickly. I need this completed by next week.',
      adminNotes: 'Priority request - customer needs expedited processing. All documents verified.',
    },
    '2': {
      customerNotes: 'Business trip scheduled for next month. Need visa approval ASAP.',
      adminNotes: 'Visa application approved. Documents submitted to immigration.',
    },
    '3': {
      customerNotes: 'Following up on the LLC formation. Please provide status update.',
      adminNotes: 'Trade license application in progress. Expected completion: 2-3 business days.',
    },
    '4': {
      customerNotes: 'Thank you for the quick service. Everything was handled professionally.',
      adminNotes: 'Service completed successfully. Customer satisfied with the process.',
    },
  };

  // Reset terms accepted and tab when request changes
  useEffect(() => {
    setTermsAccepted(false);
    setRequestDetailTab('customer');
  }, [selectedRequestDetails?.id]);

  // Get current request index and navigation functions
  const currentRequestIndex = selectedRequestDetails 
    ? mockRequests.findIndex(r => r.id === selectedRequestDetails.id)
    : -1;
  
  const canGoPrevious = currentRequestIndex > 0;
  const canGoNext = currentRequestIndex >= 0 && currentRequestIndex < mockRequests.length - 1;

  const handlePreviousRequest = () => {
    if (canGoPrevious) {
      setSelectedRequestDetails(mockRequests[currentRequestIndex - 1]);
    }
  };

  const handleNextRequest = () => {
    if (canGoNext) {
      setSelectedRequestDetails(mockRequests[currentRequestIndex + 1]);
    }
  };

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

  const handleSaveService = () => {
    // In real app, this would save to API
    console.log('Saving service:', newService);
    setIsNewServiceOpen(false);
    setNewService({
      name: '',
      category: '',
      description: '',
      shortDescription: '',
      price: 0,
      duration: '',
      provider: 'Your Company',
      area: '',
      image: '/placeholder.svg',
      features: [],
    });
    setFeatureInput('');
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto">
        <div className="flex justify-end items-center mb-8">
          <Button
            onClick={() => setIsNewServiceOpen(true)}
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Service
          </Button>
        </div>

      <Tabs value={activeTab} onValueChange={onTabChange} className="space-y-4">

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="relative border-l-4 border-purple-500 bg-gradient-to-bl from-purple-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                <CardTitle className="text-sm font-medium">Total Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockServices.length}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Active services
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="relative border-l-4 border-blue-500 bg-gradient-to-bl from-blue-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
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
              <CardHeader className="relative border-l-4 border-amber-500 bg-gradient-to-bl from-amber-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  AED {mockRequests.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.price, 0).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  From completed services
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Requests</CardTitle>
                <CardDescription>Latest service requests from customers</CardDescription>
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

            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>Your service performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="text-sm font-medium">Completion Rate</p>
                        <p className="text-xs text-muted-foreground">
                          {mockRequests.length > 0 
                            ? Math.round((mockRequests.filter(r => r.status === 'completed').length / mockRequests.length) * 100)
                            : 0}%
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium">Active Requests</p>
                        <p className="text-xs text-muted-foreground">
                          {mockRequests.filter(r => r.status === 'in_progress' || r.status === 'accepted').length} in progress
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Package className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="text-sm font-medium">Services Listed</p>
                        <p className="text-xs text-muted-foreground">
                          {mockServices.length} active services
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Manage Your Services</CardTitle>
              <CardDescription>
                Define and list services under relevant categories with pricing and documentation requirements.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mockServices.map((service) => (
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
                        <p className="text-sm text-muted-foreground">
                          {categories.find(cat => cat.id === service.category)?.name}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-bold text-green-600">AED {service.price.toLocaleString()}</p>
                          <Badge variant="secondary">{service.duration}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Service Requests & Deliveries</CardTitle>
              <CardDescription>
                Review and manage all service requests and deliveries from customers.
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
                      value={searchFilter}
                      onChange={(e) => setSearchFilter(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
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
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger className="w-full md:w-[180px]">
                      <Calendar className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filter by date" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Dates</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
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
                      <TableHead>Details</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockRequests
                      .filter((request) => {
                        const matchesSearch = searchFilter === '' || 
                          request.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          request.details.toLowerCase().includes(searchFilter.toLowerCase());
                        const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
                        return matchesSearch && matchesStatus;
                      })
                      .map((request) => (
                        <TableRow key={request.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">#{request.id}</TableCell>
                          <TableCell>
                            <div className="max-w-[300px]">
                              <button
                                onClick={() => setSelectedRequestDetails(request)}
                                className="text-sm font-medium truncate hover:text-blue-600 hover:underline text-left"
                              >
                                {request.details}
                              </button>
                              <p className="text-xs text-muted-foreground mt-1">
                                Created: {new Date(request.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(request.status)}>
                              {request.status.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm">
                              <Calendar className="h-3 w-3 text-muted-foreground" />
                              {new Date(request.createdAt).toLocaleDateString()}
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold text-green-600">
                            AED {request.price.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2 items-center">
                              {request.status === 'pending' && (
                                <Button 
                                  size="sm" 
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                  onClick={() => {
                                    // Handle accept action
                                    console.log('Accept request:', request.id);
                                  }}
                                >
                                  <Check className="h-3 w-3 mr-1" />
                                  Accept
                                </Button>
                              )}
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => setSelectedRequestDetails(request)}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    View Details
                                  </DropdownMenuItem>
                                  {request.status === 'pending' && (
                                    <>
                                      <DropdownMenuItem 
                                        className="text-red-600"
                                        onClick={() => {
                                          // Handle reject action
                                          console.log('Reject request:', request.id);
                                        }}
                                      >
                                        <X className="h-4 w-4 mr-2" />
                                        Reject Request
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                  {request.status === 'accepted' && (
                                    <>
                                      <DropdownMenuItem
                                        onClick={() => {
                                          // Handle start delivery
                                          console.log('Start delivery:', request.id);
                                        }}
                                      >
                                        <FileText className="h-4 w-4 mr-2" />
                                        Start Delivery
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                  {(request.status === 'in_progress' || request.status === 'accepted') && (
                                    <>
                                      <DropdownMenuItem
                                        onClick={() => {
                                          // Handle upload proofs
                                          console.log('Upload proofs:', request.id);
                                        }}
                                      >
                                        <Upload className="h-4 w-4 mr-2" />
                                        Upload Proofs
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        className="text-green-600"
                                        onClick={() => {
                                          // Handle mark complete
                                          console.log('Mark complete:', request.id);
                                        }}
                                      >
                                        <Check className="h-4 w-4 mr-2" />
                                        Mark Complete
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    <MessageSquare className="h-4 w-4 mr-2" />
                                    Contact Customer
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Download className="h-4 w-4 mr-2" />
                                    Download Documents
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
                {mockRequests.filter((request) => {
                  const matchesSearch = searchFilter === '' || 
                    request.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
                    request.details.toLowerCase().includes(searchFilter.toLowerCase());
                  const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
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
          {/* Earnings Summary - Separate Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 relative border-l-4 border-green-500 bg-gradient-to-bl from-green-50 to-white rounded-t-xl">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-2xl font-bold text-green-600">AED 2,850</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 relative border-l-4 border-purple-500 bg-gradient-to-bl from-purple-50 to-white rounded-t-xl">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Commission Paid</p>
                  <p className="text-2xl font-bold text-purple-600">AED 225</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Payment History Table */}
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>
                View your payment history and transaction details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Gross Amount</TableHead>
                      <TableHead>Commission</TableHead>
                      <TableHead>Net Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Invoice</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <p className="font-medium">LLC Formation Service</p>
                          <p className="text-xs text-muted-foreground">Complete LLC company formation package</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-mono">#1</span>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">Jan 20, 2024</div>
                      </TableCell>
                      <TableCell className="font-semibold">
                        AED 11,250
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        AED 1,250
                      </TableCell>
                      <TableCell className="font-semibold text-green-600">
                        AED 10,000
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
                          <p className="font-medium">Tourist Visa Service</p>
                          <p className="text-xs text-muted-foreground">30-day single-entry tourist visa</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-mono">#2</span>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">Jan 14, 2024</div>
                      </TableCell>
                      <TableCell className="font-semibold">
                        AED 405
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        AED 45
                      </TableCell>
                      <TableCell className="font-semibold text-green-600">
                        AED 360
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

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>Manage your vendor account information and business details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 pb-4 border-b">
                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <Building2 className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{user?.name || 'Vendor'}</h3>
                      <p className="text-sm text-muted-foreground">{user?.email || 'vendor@example.com'}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company-name">Company Name</Label>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <Input id="company-name" placeholder="Your Company Name" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vendor-name">Contact Person</Label>
                      <Input id="vendor-name" defaultValue={user?.name || ''} />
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
                      <Label htmlFor="location">Business Location</Label>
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
                    <div className="space-y-2">
                      <Label htmlFor="license">Trade License Number</Label>
                      <Input id="license" placeholder="Enter trade license number" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Company Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Tell us about your company and services..."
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

    {/* New Service Sheet */}
    <Sheet open={isNewServiceOpen} onOpenChange={setIsNewServiceOpen}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Add New Service</SheetTitle>
            <SheetDescription>
              Define a new service with all necessary details and pricing information.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 mt-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="service-name">Service Name *</Label>
                <Input
                  id="service-name"
                  placeholder="Enter service name"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={newService.category}
                  onValueChange={(value) => setNewService({ ...newService, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Full Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Detailed service description"
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Price (AED) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0"
                    value={newService.price}
                    onChange={(e) => setNewService({ ...newService, price: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration *</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 7-10 days"
                    value={newService.duration}
                    onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="area">Service Area *</Label>
                <Select
                  value={newService.area}
                  onValueChange={(value) => setNewService({ ...newService, area: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dubai">Dubai</SelectItem>
                    <SelectItem value="Abu Dhabi">Abu Dhabi</SelectItem>
                    <SelectItem value="Sharjah">Sharjah</SelectItem>
                    <SelectItem value="Ajman">Ajman</SelectItem>
                    <SelectItem value="Ras Al Khaimah">Ras Al Khaimah</SelectItem>
                    <SelectItem value="Fujairah">Fujairah</SelectItem>
                    <SelectItem value="Umm Al Quwain">Umm Al Quwain</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Service Features</Label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a feature (e.g., 24/7 Support, Free Consultation)"
                      value={featureInput}
                      onChange={(e) => setFeatureInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (featureInput.trim()) {
                            setNewService({
                              ...newService,
                              features: [...(newService.features || []), featureInput.trim()],
                            });
                            setFeatureInput('');
                          }
                        }
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        if (featureInput.trim()) {
                          setNewService({
                            ...newService,
                            features: [...(newService.features || []), featureInput.trim()],
                          });
                          setFeatureInput('');
                        }
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {newService.features && newService.features.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {newService.features.map((feature, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="flex items-center gap-1 px-3 py-1"
                        >
                          {feature}
                          <button
                            type="button"
                            onClick={() => {
                              const updatedFeatures = newService.features?.filter((_, i) => i !== index);
                              setNewService({ ...newService, features: updatedFeatures });
                            }}
                            className="ml-1 hover:text-red-600"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground">
                    Add key features that make your service stand out. Press Enter or click + to add.
                  </p>
                </div>
              </div>

              <div>
                <Label htmlFor="image">Service Image</Label>
                <div className="space-y-2">
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        // In real app, upload to server and get URL
                        const url = URL.createObjectURL(file);
                        setNewService({ ...newService, image: url });
                      }
                    }}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('image')?.click()}
                      className="flex-1"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                  {newService.image && (
                    <div className="aspect-video bg-muted rounded-md overflow-hidden">
                      <img
                        src={newService.image}
                        alt="Service preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setIsNewServiceOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleSaveService}>
                <Save className="h-4 w-4 mr-2" />
                Save Service
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Request Details Sheet */}
      <Sheet 
        open={!!selectedRequestDetails} 
        onOpenChange={(open) => {
          if (!open) {
            setSelectedRequestDetails(null);
            setTermsAccepted(false);
            setRequestDetailTab('customer');
          }
        }}
      >
        <SheetContent className="w-full md:w-[67%] lg:w-[50%] sm:max-w-none overflow-y-auto">
          <SheetHeader>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <SheetTitle>Request Details</SheetTitle>
                <SheetDescription>
                  View complete details and manage this service request.
                </SheetDescription>
              </div>
              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePreviousRequest}
                  disabled={!canGoPrevious}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground min-w-[60px] text-center">
                  {currentRequestIndex + 1} / {mockRequests.length}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextRequest}
                  disabled={!canGoNext}
                  className="h-8 w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </SheetHeader>

          {selectedRequestDetails && (() => {
            const customer = mockUsers.find(u => u.id === selectedRequestDetails.customerId);
            const customerAddress = customerAddresses[selectedRequestDetails.customerId] || 'Address not provided';
            const service = services.find(s => s.id === selectedRequestDetails.serviceId);
            
            return (
              <div className="space-y-6 mt-6">
                {/* Request Info */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Request #{selectedRequestDetails.id}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{selectedRequestDetails.details}</p>
                    </div>
                    <Badge className={getStatusColor(selectedRequestDetails.status)}>
                      {selectedRequestDetails.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>

                {/* Service Information */}
                {service && (
                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-medium flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Service Information
                    </h4>
                    <div className="flex gap-6">
                      {/* Service Image - Left */}
                      <div className="flex-shrink-0">
                        <div className="w-48 h-48 rounded-lg overflow-hidden border bg-muted">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      {/* Service Metadata - Right */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <h5 className="text-lg font-semibold">{service.name}</h5>
                          <p className="text-sm text-muted-foreground mt-1">{service.shortDescription}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Service Price</p>
                            <p className="font-semibold text-green-600">
                              AED {service.price.toLocaleString()}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Duration</p>
                            <p className="font-medium">{service.duration}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Provider</p>
                            <p className="font-medium">{service.provider}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Area</p>
                            <p className="font-medium">{service.area}</p>
                          </div>
                        </div>
                        {service.description && (
                          <div className="space-y-1 pt-2 border-t">
                            <p className="text-xs text-muted-foreground">Full Description</p>
                            <p className="text-sm">{service.description}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Tabs for Customer Information, Attachments, and Notes */}
                <div className="pt-4 border-t">
                  <Tabs value={requestDetailTab} onValueChange={setRequestDetailTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-muted">
                      <TabsTrigger value="customer" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Customer Info
                      </TabsTrigger>
                      <TabsTrigger value="attachments" className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Attachments
                      </TabsTrigger>
                      <TabsTrigger value="notes" className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Notes
                      </TabsTrigger>
                    </TabsList>

                    {/* Customer Information Tab */}
                    <TabsContent value="customer" className="mt-4">
                      <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">Name</p>
                          <p className="font-medium">{customer?.name || 'Unknown Customer'}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            Address
                          </p>
                          <p className="font-medium">{customerAddress}</p>
                        </div>
                        
                      </div>
                    </TabsContent>

                    {/* Attachments Tab */}
                    <TabsContent value="attachments" className="mt-4">
                      {selectedRequestDetails.attachments && selectedRequestDetails.attachments.length > 0 ? (
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">
                            Documents shared by customer or admin
                          </p>
                          <div className="space-y-2">
                            {selectedRequestDetails.attachments.map((attachment, index) => (
                              <div 
                                key={index} 
                                className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                              >
                                <div className="flex items-center gap-3">
                                  <FileText className="h-5 w-5 text-muted-foreground" />
                                  <span className="font-medium text-sm">{attachment}</span>
                                </div>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    const link = document.createElement('a');
                                    link.href = `#${attachment}`;
                                    link.download = attachment;
                                    link.click();
                                    toast({
                                      title: "Download Started",
                                      description: `Downloading ${attachment}...`,
                                    });
                                  }}
                                >
                                  <Download className="h-4 w-4 mr-2" />
                                  Download
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                          <p>No attachments available</p>
                        </div>
                      )}
                    </TabsContent>

                    {/* Notes Tab */}
                    <TabsContent value="notes" className="mt-4">
                      <div className="space-y-4">
                        {/* Customer Notes */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <h5 className="font-medium text-sm">Customer Notes</h5>
                          </div>
                          <div className="p-4 bg-muted/50 rounded-lg border">
                            {requestNotesData[selectedRequestDetails.id]?.customerNotes ? (
                              <p className="text-sm text-foreground whitespace-pre-wrap">
                                {requestNotesData[selectedRequestDetails.id].customerNotes}
                              </p>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">No customer notes available</p>
                            )}
                          </div>
                        </div>

                        {/* Admin Notes */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            <h5 className="font-medium text-sm">Admin Notes</h5>
                          </div>
                          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            {requestNotesData[selectedRequestDetails.id]?.adminNotes ? (
                              <p className="text-sm text-foreground whitespace-pre-wrap">
                                {requestNotesData[selectedRequestDetails.id].adminNotes}
                              </p>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">No admin notes available</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* Actions */}
                <div className="space-y-4 pt-4 border-t">
                  <h4 className="font-medium">Actions</h4>
                  {selectedRequestDetails.status === 'pending' && (
                    <div className="space-y-4">
                      <div className="flex items-start space-x-2 p-4 border rounded-lg bg-muted/30">
                        <Checkbox 
                          id="terms" 
                          checked={termsAccepted}
                          onCheckedChange={(checked) => setTermsAccepted(checked === true)}
                        />
                        <div className="flex-1">
                          <Label 
                            htmlFor="terms" 
                            className="text-sm font-medium cursor-pointer"
                          >
                            I have read and agree to the{' '}
                            <a 
                              href="/terms-and-conditions" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-700 underline"
                              onClick={(e) => e.stopPropagation()}
                            >
                              terms and conditions
                            </a>
                          </Label>
                          <p className="text-xs text-muted-foreground mt-1">
                            By accepting this request, you agree to fulfill the service requirements and comply with platform policies.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button 
                          className="bg-green-600 hover:bg-green-700"
                          disabled={!termsAccepted}
                          onClick={() => {
                            if (termsAccepted) {
                              // Handle accept action
                              console.log('Accept request:', selectedRequestDetails.id);
                              toast({
                                title: "Request Accepted",
                                description: "The request has been accepted successfully.",
                              });
                            }
                          }}
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Accept Request
                        </Button>
                        <Button 
                          variant="outline" 
                          className="text-red-600 hover:text-red-700"
                          onClick={() => {
                            // Handle reject action
                            console.log('Reject request:', selectedRequestDetails.id);
                            toast({
                              title: "Request Rejected",
                              description: "The request has been rejected.",
                              variant: "destructive",
                            });
                          }}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Reject Request
                        </Button>
                      </div>
                    </div>
                  )}
                  {selectedRequestDetails.status === 'accepted' && (
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <FileText className="h-4 w-4 mr-2" />
                      Start Delivery
                    </Button>
                  )}
                  {(selectedRequestDetails.status === 'in_progress' || selectedRequestDetails.status === 'accepted') && (
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Proofs
                      </Button>
                      <Button variant="outline" className="bg-green-50 hover:bg-green-100 text-green-700">
                        <Check className="h-4 w-4 mr-2" />
                        Mark Complete
                      </Button>
                    </div>
                  )}
                </div>

                
              </div>
            );
          })()}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default VendorDashboard;
