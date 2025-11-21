import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { 
  Plus, Edit, Trash2, Save, X, Settings, FolderTree, Percent,
  Building2, Plane, Hotel, Landmark, Wallet, TrendingUp, Shield,
  DollarSign, Wrench, Calendar, Home, Package, Users, ShoppingBag,
  CheckCircle, Clock, AlertCircle, ArrowUp, ArrowDown, Activity, Eye, ExternalLink, Circle, Search,
  UserCheck, FileText, Download, Filter, Mail, Phone, MapPin, Star, Ban, CheckCircle2, XCircle, User as UserIcon
} from 'lucide-react';
import { Category, ServiceRequest, User } from '@/types/service';
import { categories as initialCategories, mockServiceRequests, mockUsers, services } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AdminDashboardProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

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
  Package,
};

const AdminDashboard = ({ activeTab, onTabChange }: AdminDashboardProps) => {
  const [categories, setCategories] = useState<Category[]>(initialCategories.map(cat => ({
    ...cat,
    commissionMargin: cat.commissionMargin || 15, // Default 15%
    isActive: cat.isActive !== undefined ? cat.isActive : true,
  })));
  const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [newCategory, setNewCategory] = useState<Partial<Category>>({
    name: '',
    icon: 'Package',
    commissionMargin: 15,
    isActive: true,
  });
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<User | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);
  const [vendorSearch, setVendorSearch] = useState('');
  const [customerSearch, setCustomerSearch] = useState('');
  const [vendorStatusFilter, setVendorStatusFilter] = useState('all');
  const [reportDateRange, setReportDateRange] = useState('month');
  const [todoTasks, setTodoTasks] = useState([
    { id: '1', title: 'Review pending service requests', completed: false, priority: 'high' },
    { id: '2', title: 'Update commission margins for Q1', completed: false, priority: 'medium' },
    { id: '3', title: 'Approve new vendor applications', completed: false, priority: 'high' },
    { id: '4', title: 'Generate monthly revenue report', completed: true, priority: 'low' },
  ]);
  const { toast } = useToast();

  const handleSaveCategory = () => {
    if (!newCategory.name || !newCategory.icon) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    if (editingCategory) {
      // Update existing category
      setCategories(categories.map(cat =>
        cat.id === editingCategory.id
          ? { ...cat, ...newCategory, count: cat.count }
          : cat
      ));
      toast({
        title: 'Category Updated',
        description: `${newCategory.name} has been updated successfully.`,
      });
    } else {
      // Create new category
      const category: Category = {
        id: `cat-${Date.now()}`,
        name: newCategory.name!,
        icon: newCategory.icon!,
        count: 0,
        commissionMargin: newCategory.commissionMargin || 15,
        isActive: newCategory.isActive !== undefined ? newCategory.isActive : true,
      };
      setCategories([...categories, category]);
      toast({
        title: 'Category Created',
        description: `${category.name} has been created successfully.`,
      });
    }

    setIsCategorySheetOpen(false);
    setEditingCategory(null);
    setNewCategory({
      name: '',
      icon: 'Package',
      commissionMargin: 15,
      isActive: true,
    });
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setNewCategory({
      name: category.name,
      icon: category.icon,
      commissionMargin: category.commissionMargin || 15,
      isActive: category.isActive !== undefined ? category.isActive : true,
    });
    setIsCategorySheetOpen(true);
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategories(categories.filter(cat => cat.id !== categoryId));
    toast({
      title: 'Category Deleted',
      description: 'Category has been removed successfully.',
    });
  };

  const iconOptions = [
    'Package', 'Building2', 'Plane', 'Hotel', 'Landmark', 'Wallet', 'TrendingUp',
    'Shield', 'DollarSign', 'Wrench', 'Calendar', 'Home', 'Users', 'Briefcase',
    'FileText', 'CreditCard', 'ShoppingCart', 'Star', 'Heart', 'Bell'
  ];

  // Dashboard data calculations
  const allRequests = mockServiceRequests;
  const allVendors = mockUsers.filter(u => u.role === 'vendor');
  const allCustomers = mockUsers.filter(u => u.role === 'customer');
  
  const totalRevenue = allRequests
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => sum + r.price, 0);
  
  const platformCommission = allRequests
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => {
      const category = categories.find(c => c.id === services.find(s => s.id === r.serviceId)?.category);
      const margin = category?.commissionMargin || 15;
      return sum + (r.price * margin / 100);
    }, 0);
  
  const newRequests = allRequests.filter(r => {
    const created = new Date(r.createdAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return created >= weekAgo;
  });
  
  const completedProjects = allRequests.filter(r => r.status === 'completed').length;
  const pendingRequests = allRequests.filter(r => r.status === 'pending').length;
  const inProgressRequests = allRequests.filter(r => r.status === 'in_progress').length;
  
  // Chart data - Last 7 days
  const salesData = [
    { date: 'Jan 8', revenue: 850, requests: 2 },
    { date: 'Jan 9', revenue: 0, requests: 0 },
    { date: 'Jan 10', revenue: 450, requests: 1 },
    { date: 'Jan 11', revenue: 0, requests: 0 },
    { date: 'Jan 12', revenue: 0, requests: 0 },
    { date: 'Jan 13', revenue: 0, requests: 0 },
    { date: 'Jan 14', revenue: 0, requests: 0 },
    { date: 'Jan 15', revenue: 12500, requests: 1 },
  ];
  
  // Status distribution
  const statusData = [
    { name: 'Completed', value: completedProjects, color: '#10b981' },
    { name: 'In Progress', value: inProgressRequests, color: '#8b5cf6' },
    { name: 'Pending', value: pendingRequests, color: '#f59e0b' },
    { name: 'Accepted', value: allRequests.filter(r => r.status === 'accepted').length, color: '#3b82f6' },
  ];
  
  // Top vendors by revenue
  const vendorRevenue = allVendors.map(vendor => {
    const vendorRequests = allRequests.filter(r => r.vendorId === vendor.id && r.status === 'completed');
    const revenue = vendorRequests.reduce((sum, r) => sum + r.price, 0);
    const vendorServices = services.filter(s => s.vendorId === vendor.id);
    const totalRequests = allRequests.filter(r => r.vendorId === vendor.id);
    return {
      ...vendor,
      revenue,
      completedCount: vendorRequests.length,
      servicesCount: vendorServices.length,
      totalRequests: totalRequests.length,
      pendingRequests: totalRequests.filter(r => r.status === 'pending').length,
      isActive: true, // Mock active status
    };
  }).sort((a, b) => b.revenue - a.revenue);

  // Customer statistics
  const customerStats = allCustomers.map(customer => {
    const customerRequests = allRequests.filter(r => r.customerId === customer.id);
    const totalSpent = customerRequests.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.price, 0);
    return {
      ...customer,
      totalRequests: customerRequests.length,
      completedRequests: customerRequests.filter(r => r.status === 'completed').length,
      totalSpent,
      lastActivity: customerRequests.length > 0 
        ? new Date(Math.max(...customerRequests.map(r => new Date(r.updatedAt).getTime())))
        : null,
    };
  });

  // Filtered vendors
  const filteredVendors = vendorRevenue.filter(vendor => {
    const matchesSearch = vendorSearch === '' || 
      vendor.name.toLowerCase().includes(vendorSearch.toLowerCase()) ||
      vendor.email.toLowerCase().includes(vendorSearch.toLowerCase());
    const matchesStatus = vendorStatusFilter === 'all' || 
      (vendorStatusFilter === 'active' && vendor.isActive) ||
      (vendorStatusFilter === 'inactive' && !vendor.isActive);
    return matchesSearch && matchesStatus;
  });

  // Filtered customers
  const filteredCustomers = customerStats.filter(customer => {
    return customerSearch === '' ||
      customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      customer.email.toLowerCase().includes(customerSearch.toLowerCase());
  });
  
  // Recent activity
  const recentActivity = [
    { type: 'request', message: 'New service request from Jane Customer', time: '2 hours ago', status: 'pending' },
    { type: 'completion', message: 'LLC Formation service completed by John Vendor', time: '5 hours ago', status: 'completed' },
    { type: 'vendor', message: 'New vendor registration: Emirates Business Setup', time: '1 day ago', status: 'info' },
    { type: 'request', message: 'Tourist visa request accepted', time: '2 days ago', status: 'accepted' },
  ];

  return (
    <div className="min-h-screen">
      <div className="container mx-auto max-w-8xl">
        <Tabs value={activeTab} onValueChange={onTabChange} className="space-y-4">
          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Platform Overview</h1>
                <p className="text-muted-foreground mt-1">Monitor your marketplace performance and activity</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
              {/* Left Column - Main Content */}
              <div className="space-y-6">
                {/* 3 Metric Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                  {/* Services Card */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-purple-500 bg-gradient-to-bl from-purple-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                      <CardTitle className="text-md font-medium">Services</CardTitle>
                      <Package className="h-6 w-6 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Pending</span>
                          <span className="text-lg font-bold">{pendingRequests}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Active</span>
                          <span className="text-lg font-bold">{inProgressRequests}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Completed</span>
                          <span className="text-lg font-bold">{completedProjects}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Active Network Card */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-blue-500 bg-gradient-to-bl from-blue-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                      <CardTitle className="text-md font-medium">Active Network</CardTitle>
                      <Users className="h-6 w-6 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Customers</span>
                          <span className="text-lg font-bold">{allCustomers.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Vendors</span>
                          <span className="text-lg font-bold">{allVendors.length}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Revenue Card */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-green-500 bg-gradient-to-bl from-green-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                      <CardTitle className="text-md font-medium">Revenue</CardTitle>
                      <DollarSign className="h-6 w-6 text-green-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Total</span>
                          <span className="text-lg font-bold">AED {totalRevenue.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Commission</span>
                          <span className="text-lg font-bold">AED {platformCommission.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Tabular Data */}
                <div className="grid gap-4">
                  {/* Recent Requests Table */}
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle>Recent Service Requests</CardTitle>
                          <CardDescription>Latest customer requests requiring attention</CardDescription>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onTabChange('service-requests')}
                          className="flex items-center gap-2"
                        >
                          <span>View All</span>
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Request ID</TableHead>
                              <TableHead>Customer</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Amount</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {allRequests.slice(0, 5).map((request) => {
                              const customer = allCustomers.find(c => c.id === request.customerId);
                              const getStatusBadge = (status: string) => {
                                const colors: Record<string, string> = {
                                  pending: 'bg-yellow-100 text-yellow-800',
                                  accepted: 'bg-blue-100 text-blue-800',
                                  in_progress: 'bg-purple-100 text-purple-800',
                                  completed: 'bg-green-100 text-green-800',
                                  rejected: 'bg-red-100 text-red-800',
                                };
                                return colors[status] || 'bg-gray-100 text-gray-800';
                              };
                              return (
                                <TableRow 
                                  key={request.id}
                                  className="cursor-pointer hover:bg-muted/50"
                                  onClick={() => setSelectedRequest(request)}
                                >
                                  <TableCell className="font-medium">#{request.id}</TableCell>
                                  <TableCell>{customer?.name || 'Unknown'}</TableCell>
                                  <TableCell>
                                    <Badge className={getStatusBadge(request.status)}>
                                      {request.status.replace('_', ' ')}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="font-semibold">AED {request.price.toLocaleString()}</TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Top Services Table */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Top Services</CardTitle>
                      <CardDescription>Services ranked by revenue</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Rank</TableHead>
                              <TableHead>Service</TableHead>
                              <TableHead>Category</TableHead>
                              <TableHead>Completed</TableHead>
                              <TableHead className="text-right">Revenue</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {services.map(service => {
                              const serviceRequests = allRequests.filter(r => r.serviceId === service.id && r.status === 'completed');
                              const serviceRevenue = serviceRequests.reduce((sum, r) => sum + r.price, 0);
                              return { ...service, serviceRevenue, completedCount: serviceRequests.length };
                            })
                            .sort((a, b) => b.serviceRevenue - a.serviceRevenue)
                            .slice(0, 5)
                            .map((service, index) => {
                              const category = categories.find(c => c.id === service.category);
                              return (
                                <TableRow key={service.id}>
                                  <TableCell>
                                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">
                                      {index + 1}
                                    </div>
                                  </TableCell>
                                  <TableCell className="font-medium">{service.name}</TableCell>
                                  <TableCell>{category?.name || service.category}</TableCell>
                                  <TableCell>{service.completedCount}</TableCell>
                                  <TableCell className="text-right font-semibold text-green-600">
                                    AED {service.serviceRevenue.toLocaleString()}
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                            {services.length === 0 && (
                              <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground py-4">
                                  No services available
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Right Column - Recent Updates */}
              <div className="space-y-4">
                <Card className=" top-6">
                  <CardHeader>
                    <CardTitle>Recent Updates</CardTitle>
                    <CardDescription>Latest platform activity</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-0">
                      {recentActivity.map((activity, index) => {
                        const getActivityIcon = () => {
                          switch (activity.type) {
                            case 'request': return <ShoppingBag className="h-4 w-4" />;
                            case 'completion': return <CheckCircle className="h-4 w-4" />;
                            case 'vendor': return <Users className="h-4 w-4" />;
                            default: return <Activity className="h-4 w-4" />;
                          }
                        };
                        const getStatusColor = () => {
                          switch (activity.status) {
                            case 'completed': return 'text-green-600';
                            case 'pending': return 'text-yellow-600';
                            case 'accepted': return 'text-blue-600';
                            default: return 'text-muted-foreground';
                          }
                        };
                        return (
                          <div key={index} className="flex items-start gap-3 p-3 border-b-1 rounded-lg hover:bg-muted/50 transition-colors">
                            <div className={`mt-0.5 flex-shrink-0 ${getStatusColor()}`}>
                              {getActivityIcon()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium">{activity.message}</p>
                              <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Todo Tasks */}
                <Card>
                  <CardHeader>
                    <CardTitle>Todo Tasks</CardTitle>
                    <CardDescription>Your pending tasks</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {todoTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => {
                          setTodoTasks(todoTasks.map(t =>
                            t.id === task.id ? { ...t, completed: !t.completed } : t
                          ));
                        }}
                      >
                        <button
                          className={`mt-0.5 flex-shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            task.completed
                              ? 'bg-green-600 border-green-600'
                              : 'border-gray-300 hover:border-green-600'
                          }`}
                        >
                          {task.completed && <CheckCircle className="h-3 w-3 text-white" />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm ${
                              task.completed
                                ? 'line-through text-muted-foreground'
                                : 'font-medium'
                            }`}
                          >
                            {task.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className={`text-xs ${
                                task.priority === 'high'
                                  ? 'border-red-300 text-red-700'
                                  : task.priority === 'medium'
                                  ? 'border-yellow-300 text-yellow-700'
                                  : 'border-gray-300 text-gray-700'
                              }`}
                            >
                              {task.priority}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Service Requests Tab */}
          <TabsContent value="service-requests" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Service Requests Management</h1>
                <p className="text-muted-foreground mt-1">View and manage all service requests from customers</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            <Card>
              <CardContent>
                <div className="mb-6 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                      <Input
                        placeholder="Search by request ID, customer name..."
                        className="pl-10"
                      />
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-full md:w-[180px]">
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

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Request ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allRequests.map((request) => {
                        const customer = allCustomers.find(c => c.id === request.customerId);
                        const service = services.find(s => s.id === request.serviceId);
                        const getStatusBadge = (status: string) => {
                          const colors: Record<string, string> = {
                            pending: 'bg-yellow-100 text-yellow-800',
                            accepted: 'bg-blue-100 text-blue-800',
                            in_progress: 'bg-purple-100 text-purple-800',
                            completed: 'bg-green-100 text-green-800',
                            rejected: 'bg-red-100 text-red-800',
                          };
                          return colors[status] || 'bg-gray-100 text-gray-800';
                        };
                        return (
                          <TableRow 
                            key={request.id}
                            className="cursor-pointer hover:bg-muted/50"
                            onClick={() => setSelectedRequest(request)}
                          >
                            <TableCell className="font-medium">#{request.id}</TableCell>
                            <TableCell>{customer?.name || 'Unknown'}</TableCell>
                            <TableCell>{service?.name || 'N/A'}</TableCell>
                            <TableCell>
                              <Badge className={getStatusBadge(request.status)}>
                                {request.status.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {new Date(request.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="font-semibold">
                              AED {request.price.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedRequest(request);
                                }}
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Vendors Tab */}
          <TabsContent value="vendors" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Vendors Management</h1>
                <p className="text-muted-foreground mt-1">Manage vendor accounts, view performance metrics, and monitor activity</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            {/* Vendor Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-amber-500 bg-gradient-to-bl from-amber-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
                  <Users className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{allVendors.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {filteredVendors.filter(v => v.isActive).length} active
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-rose-500 bg-gradient-to-bl from-rose-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Total Services</CardTitle>
                  <Package className="h-4 w-4 text-rose-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{services.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Across all vendors
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-green-500 bg-gradient-to-br from-green-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Vendor Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    AED {vendorRevenue.reduce((sum, v) => sum + v.revenue, 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Total from vendors
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-blue-500 bg-gradient-to-br from-blue-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Avg. Revenue/Vendor</CardTitle>
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    AED {allVendors.length > 0 ? Math.round(vendorRevenue.reduce((sum, v) => sum + v.revenue, 0) / allVendors.length).toLocaleString() : '0'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Average per vendor
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Vendors Table */}
            <Card>
              <CardContent>
                <div className="mb-6 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search vendors by name or email..."
                        value={vendorSearch}
                        onChange={(e) => setVendorSearch(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={vendorStatusFilter} onValueChange={setVendorStatusFilter}>
                      <SelectTrigger className="w-full md:w-[180px]">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Vendors</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Services</TableHead>
                        <TableHead>Total Requests</TableHead>
                        <TableHead>Completed</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVendors.map((vendor) => (
                        <TableRow 
                          key={vendor.id}
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => setSelectedVendor(vendor)}
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <Users className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium">{vendor.name}</p>
                                <p className="text-xs text-muted-foreground">{vendor.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{vendor.servicesCount || 0}</TableCell>
                          <TableCell>{vendor.totalRequests || 0}</TableCell>
                          <TableCell>{vendor.completedCount || 0}</TableCell>
                          <TableCell className="font-semibold text-green-600">
                            AED {vendor.revenue.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Badge className={vendor.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {vendor.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedVendor(vendor);
                              }}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredVendors.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                            No vendors found matching your filters.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Customers Management</h1>
                <p className="text-muted-foreground mt-1">View customer accounts, purchase history, and engagement metrics</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            {/* Customer Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-purple-500 bg-gradient-to-br from-purple-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                  <UserCheck className="h-4 w-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{allCustomers.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Registered users
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-blue-500 bg-gradient-to-br from-blue-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
                  <Activity className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {customerStats.filter(c => c.totalRequests > 0).length}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    With requests
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-green-500 bg-gradient-to-br from-green-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    AED {customerStats.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    All customers
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative border-l-4 border-amber-500 bg-gradient-to-bl from-amber-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle className="text-sm font-medium">Avg. Spent/Customer</CardTitle>
                  <TrendingUp className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    AED {allCustomers.length > 0 ? Math.round(customerStats.reduce((sum, c) => sum + c.totalSpent, 0) / allCustomers.length).toLocaleString() : '0'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Average per customer
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Customers Table */}
            <Card>
              <CardHeader>
                <div className="mb-6">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search customers by name or email..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Total Requests</TableHead>
                        <TableHead>Completed</TableHead>
                        <TableHead>Total Spent</TableHead>
                        <TableHead>Last Activity</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredCustomers.map((customer) => (
                        <TableRow 
                          key={customer.id}
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => setSelectedCustomer(customer)}
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <UserCheck className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium">{customer.name}</p>
                                <p className="text-xs text-muted-foreground">{customer.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{customer.totalRequests}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{customer.completedRequests}</Badge>
                          </TableCell>
                          <TableCell className="font-semibold text-green-600">
                            AED {customer.totalSpent.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            {customer.lastActivity 
                              ? new Date(customer.lastActivity).toLocaleDateString()
                              : 'Never'}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCustomer(customer);
                              }}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredCustomers.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                            No customers found matching your search.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Reports & Analytics</h1>
                <p className="text-muted-foreground mt-1">Generate comprehensive reports on platform performance, revenue, and user activity</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            {/* Report Filters */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Reports & Analytics</CardTitle>
                    <CardDescription>
                      Generate comprehensive reports on platform performance, revenue, and user activity
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Select value={reportDateRange} onValueChange={setReportDateRange}>
                      <SelectTrigger className="w-[180px]">
                        <Calendar className="h-4 w-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="week">Last Week</SelectItem>
                        <SelectItem value="month">Last Month</SelectItem>
                        <SelectItem value="quarter">Last Quarter</SelectItem>
                        <SelectItem value="year">Last Year</SelectItem>
                        <SelectItem value="all">All Time</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Financial Reports */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="relative border-l-4 border-green-500 bg-gradient-to-bl from-green-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Total revenue and commission breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Revenue</p>
                        <p className="text-2xl font-bold">AED {totalRevenue.toLocaleString()}</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Platform Commission</p>
                        <p className="text-2xl font-bold">AED {platformCommission.toLocaleString()}</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Vendor Payout</p>
                        <p className="text-2xl font-bold">AED {(totalRevenue - platformCommission).toLocaleString()}</p>
                      </div>
                      <Users className="h-8 w-8 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="relative border-l-4 border-purple-500 bg-gradient-to-bl from-purple-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle>Service Performance</CardTitle>
                  <CardDescription>Top performing services by revenue</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {services.slice(0, 5).map((service) => {
                      const serviceRequests = allRequests.filter(r => r.serviceId === service.id && r.status === 'completed');
                      const serviceRevenue = serviceRequests.reduce((sum, r) => sum + r.price, 0);
                      return (
                        <div key={service.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{service.name}</p>
                            <p className="text-xs text-muted-foreground">{serviceRequests.length} completed</p>
                          </div>
                          <p className="font-bold text-green-600">AED {serviceRevenue.toLocaleString()}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="relative border-l-4 border-blue-500 bg-gradient-to-bl from-blue-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Revenue over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      revenue: { label: "Revenue (AED)", color: "#10b981" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                        <YAxis stroke="#6b7280" fontSize={12} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="relative border-l-4 border-rose-500 bg-gradient-to-bl from-rose-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                  <CardTitle>Category Performance</CardTitle>
                  <CardDescription>Revenue by service category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      revenue: { label: "Revenue", color: "#3b82f6" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categories.slice(0, 5).map(cat => {
                        const catServices = services.filter(s => s.category === cat.id);
                        const catRequests = allRequests.filter(r => 
                          catServices.some(s => s.id === r.serviceId) && r.status === 'completed'
                        );
                        const catRevenue = catRequests.reduce((sum, r) => sum + r.price, 0);
                        return { name: cat.name, revenue: catRevenue };
                      })}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="name" stroke="#6b7280" fontSize={10} angle={-45} textAnchor="end" height={80} />
                        <YAxis stroke="#6b7280" fontSize={12} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Summary Statistics */}
            <Card>
                <CardHeader className="relative border-l-4 border-amber-500 bg-gradient-to-bl from-amber-50 to-white rounded-t-xl -mx-4 -mt-3 px-4 pt-3">
                <CardTitle>Platform Statistics</CardTitle>
                <CardDescription>Key metrics and performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Services</p>
                    <p className="text-2xl font-bold mt-1">{services.length}</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Requests</p>
                    <p className="text-2xl font-bold mt-1">{allRequests.length}</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Completion Rate</p>
                    <p className="text-2xl font-bold mt-1">
                      {allRequests.length > 0 ? Math.round((completedProjects / allRequests.length) * 100) : 0}%
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Avg. Request Value</p>
                    <p className="text-2xl font-bold mt-1">
                      AED {allRequests.length > 0 ? Math.round(allRequests.reduce((sum, r) => sum + r.price, 0) / allRequests.length).toLocaleString() : '0'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Service Categories Management</h1>
                <p className="text-muted-foreground mt-1">Define service categories and set commission margins for each category</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Button
                    onClick={() => {
                      setEditingCategory(null);
                      setNewCategory({
                        name: '',
                        icon: 'Package',
                        commissionMargin: 15,
                        isActive: true,
                      });
                      setIsCategorySheetOpen(true);
                    }}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Category
                  </Button>
              </div>
            </div>

            <Card>
              <CardContent>
                <div className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[60px]">Icon</TableHead>
                        <TableHead>Category Name</TableHead>
                        
                        <TableHead>Active Leads</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((category) => {
                        const IconComponent = iconMap[category.icon] || Package;
                        return (
                          <TableRow key={category.id}>
                            <TableCell>
                              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                                <IconComponent className="h-5 w-5 text-foreground" />
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">{category.name}</TableCell>
                            
                            <TableCell>{category.count}</TableCell>
                            <TableCell>
                              <Badge
                                variant={category.isActive ? 'default' : 'secondary'}
                                className={category.isActive ? 'bg-green-100 text-green-800' : ''}
                              >
                                {category.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEditCategory(category)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteCategory(category.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>

                  {categories.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No categories defined yet.</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Click "Add Category" to create your first category.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            {/* Welcome Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Platform Settings</h1>
                <p className="text-muted-foreground mt-1">Configure general platform settings and defaults</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Platform Settings</CardTitle>
                <CardDescription>
                  Configure general platform settings and defaults.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Default Commission Margin</Label>
                    <Input
                      type="number"
                      placeholder="15"
                      defaultValue="15"
                      min="0"
                      max="100"
                    />
                    <p className="text-sm text-muted-foreground">
                      Default commission percentage applied to new categories.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Platform Name</Label>
                    <Input defaultValue="Anything in Dubai (AID)" />
                  </div>
                  <div className="space-y-2">
                    <Label>Support Email</Label>
                    <Input type="email" defaultValue="support@aid.com" />
                  </div>
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Category Sheet */}
      <Sheet open={isCategorySheetOpen} onOpenChange={setIsCategorySheetOpen}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              {editingCategory ? 'Edit Category' : 'Create New Category'}
            </SheetTitle>
            <SheetDescription>
              {editingCategory
                ? 'Update category details and commission margin.'
                : 'Define a new service category with commission settings.'}
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 mt-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="category-name">Category Name *</Label>
                <Input
                  id="category-name"
                  placeholder="e.g., Company Formation"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="category-icon">Icon *</Label>
                <Select
                  value={newCategory.icon}
                  onValueChange={(value) => setNewCategory({ ...newCategory, icon: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an icon" />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        {icon}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="commission-margin">Commission Margin (%) *</Label>
                <Input
                  id="commission-margin"
                  type="number"
                  placeholder="15"
                  value={newCategory.commissionMargin}
                  onChange={(e) =>
                    setNewCategory({
                      ...newCategory,
                      commissionMargin: Number(e.target.value),
                    })
                  }
                  min="0"
                  max="100"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Percentage of service price that goes to platform (e.g., 15 means 15%).
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="is-active"
                  checked={newCategory.isActive}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, isActive: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="is-active" className="cursor-pointer">
                  Category is active (visible to vendors and customers)
                </Label>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsCategorySheetOpen(false);
                  setEditingCategory(null);
                }}
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleSaveCategory}>
                <Save className="mr-2 h-4 w-4" />
                {editingCategory ? 'Update' : 'Create'} Category
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Vendor Details Sheet */}
      <Sheet open={!!selectedVendor} onOpenChange={() => setSelectedVendor(null)}>
        <SheetContent className="w-full md:w-[67%] lg:w-[50%] sm:max-w-none overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Vendor Details</SheetTitle>
            <SheetDescription>
              View complete vendor information and performance metrics
            </SheetDescription>
          </SheetHeader>

          {selectedVendor && (
            <div className="space-y-6 mt-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedVendor.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedVendor.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Total Services</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {vendorRevenue.find(v => v.id === selectedVendor.id)?.servicesCount || 0}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-green-600">
                      AED {vendorRevenue.find(v => v.id === selectedVendor.id)?.revenue.toLocaleString() || '0'}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Completed Requests</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {vendorRevenue.find(v => v.id === selectedVendor.id)?.completedCount || 0}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Pending Requests</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {vendorRevenue.find(v => v.id === selectedVendor.id)?.pendingRequests || 0}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Vendor Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {services.filter(s => s.vendorId === selectedVendor.id).map(service => (
                      <div key={service.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-xs text-muted-foreground">{service.category}</p>
                        </div>
                        <p className="font-semibold">AED {service.price.toLocaleString()}</p>
                      </div>
                    ))}
                    {services.filter(s => s.vendorId === selectedVendor.id).length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No services listed</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Customer Details Sheet */}
      <Sheet open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
        <SheetContent className="w-full md:w-[67%] lg:w-[50%] sm:max-w-none overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Customer Details</SheetTitle>
            <SheetDescription>
              View complete customer information and purchase history
            </SheetDescription>
          </SheetHeader>

          {selectedCustomer && (
            <div className="space-y-6 mt-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <UserCheck className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedCustomer.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedCustomer.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Total Requests</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {customerStats.find(c => c.id === selectedCustomer.id)?.totalRequests || 0}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Total Spent</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-green-600">
                      AED {customerStats.find(c => c.id === selectedCustomer.id)?.totalSpent.toLocaleString() || '0'}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Completed</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {customerStats.find(c => c.id === selectedCustomer.id)?.completedRequests || 0}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Last Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium">
                      {customerStats.find(c => c.id === selectedCustomer.id)?.lastActivity
                        ? new Date(customerStats.find(c => c.id === selectedCustomer.id)!.lastActivity!).toLocaleDateString()
                        : 'Never'}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Request History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {allRequests.filter(r => r.customerId === selectedCustomer.id).map(request => {
                      const service = services.find(s => s.id === request.serviceId);
                      return (
                        <div key={request.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{service?.name || 'Unknown Service'}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(request.createdAt).toLocaleDateString()} • 
                              <Badge className={`ml-2 ${
                                request.status === 'completed' ? 'bg-green-100 text-green-800' :
                                request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {request.status.replace('_', ' ')}
                              </Badge>
                            </p>
                          </div>
                          <p className="font-semibold">AED {request.price.toLocaleString()}</p>
                        </div>
                      );
                    })}
                    {allRequests.filter(r => r.customerId === selectedCustomer.id).length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No requests yet</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Request Details Sheet */}
      <Sheet open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <SheetContent className="w-full md:w-[67%] lg:w-[50%] sm:max-w-none overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Request Details</SheetTitle>
            <SheetDescription>
              View complete details of this service request
            </SheetDescription>
          </SheetHeader>

          {selectedRequest && (() => {
            const customer = allCustomers.find(c => c.id === selectedRequest.customerId);
            const vendor = allVendors.find(v => v.id === selectedRequest.vendorId);
            const service = services.find(s => s.id === selectedRequest.serviceId);
            const customerAddress = customer?.email ? `${customer.email}` : 'Address not provided';
            
            return (
              <div className="space-y-6 mt-6">
                {/* Request Info */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Request #{selectedRequest.id}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{selectedRequest.details}</p>
                    </div>
                    <Badge className={
                      selectedRequest.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      selectedRequest.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                      selectedRequest.status === 'in_progress' ? 'bg-purple-100 text-purple-800' :
                      selectedRequest.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }>
                      {selectedRequest.status.replace('_', ' ')}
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

                {/* Customer Information */}
                <div className="space-y-4 pt-4 border-t">
                  <h4 className="font-medium flex items-center gap-2">
                    <UserIcon className="h-4 w-4" />
                    Customer Information
                  </h4>
                  <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium">{customer?.name || 'Unknown Customer'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Mail className="h-3 w-3" />
                        Email
                      </p>
                      <p className="font-medium">{customer?.email || 'Not provided'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        Phone
                      </p>
                      <p className="font-medium">{customer?.email || 'Not provided'}</p>
                    </div>
                  </div>
                </div>

                {/* Vendor Information */}
                {vendor && (
                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-medium flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      Vendor Information
                    </h4>
                    <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-medium">{vendor.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <Mail className="h-3 w-3" />
                          Email
                        </p>
                        <p className="font-medium">{vendor.email}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Attachments */}
                {selectedRequest.attachments && selectedRequest.attachments.length > 0 && (
                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Attachments
                    </h4>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        Documents shared by customer or admin
                      </p>
                      <div className="space-y-2">
                        {selectedRequest.attachments.map((attachment, index) => (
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
                  </div>
                )}

                {/* Notes */}
                <div className="space-y-4 pt-4 border-t">
                  <h4 className="font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Notes
                  </h4>
                  <div className="space-y-2">
                    <Textarea
                      placeholder="Add notes about this request..."
                      className="min-h-[100px]"
                      defaultValue={selectedRequest.details}
                    />
                    <Button size="sm" className="w-full">
                      <Save className="h-4 w-4 mr-2" />
                      Save Notes
                    </Button>
                  </div>
                </div>
              </div>
            );
          })()}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default AdminDashboard;

