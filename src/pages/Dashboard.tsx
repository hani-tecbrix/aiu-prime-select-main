import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import VendorDashboard from '@/pages/VendorDashboard';
import CustomerDashboard from '@/pages/CustomerDashboard';
import AdminDashboard from '@/pages/AdminDashboard';
import Navbar from '@/components/Navbar';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, ClipboardList, DollarSign, Truck, CreditCard, FolderTree, Settings, Users, UserCheck, FileText, LayoutDashboard, User, ShoppingCart } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const getInitialTab = () => {
    if (!user) return 'browse';
    if (user.role === 'vendor') return 'dashboard';
    if (user.role === 'admin') return 'dashboard';
    return 'dashboard';
  };
  
  const [activeTab, setActiveTab] = useState(() => getInitialTab());
  
  // Update tab when user changes
  React.useEffect(() => {
    if (user) {
      const newTab = getInitialTab();
      setActiveTab(newTab);
    }
  }, [user]);

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen">
      {/* Use the same Navbar as public pages */}
      <Navbar />

      {/* Dark Navigation Header with Tabs */}
      <div className="bg-slate-800 border-b sticky top-0 z-50">
        <div className="container mx-auto">
          

          {/* Tabs Row */}
          <div className="border-t border-slate-700">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="h-12 bg-transparent p-0 w-auto justify-start gap-0">
                {user.role === 'admin' ? (
                  <>
                    <TabsTrigger 
                      value="dashboard" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <Package className="h-4 w-4" />
                      <span>Dashboard</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="service-requests" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <ClipboardList className="h-4 w-4" />
                      <span>Service Requests</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="vendors" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <Users className="h-4 w-4" />
                      <span>Vendors</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="customers" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <UserCheck className="h-4 w-4" />
                      <span>Customers</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="reports" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Reports</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="categories" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <FolderTree className="h-4 w-4" />
                      <span>Categories</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="settings" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </TabsTrigger>
                  </>
                ) : user.role === 'vendor' ? (
                  <>
                    <TabsTrigger 
                      value="dashboard" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="services" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <Package className="h-4 w-4" />
                      <span>My Services</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="requests" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <ClipboardList className="h-4 w-4" />
                      <span>Requests & Deliveries</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="payments" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Payments</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="profile" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </TabsTrigger>
                  </>
                ) : (
                  <>
                    <TabsTrigger 
                      value="dashboard" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="browse" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <Package className="h-4 w-4" />
                      <span>Browse Services</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="requests" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <ClipboardList className="h-4 w-4" />
                      <span>My Requests</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="payments" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <DollarSign className="h-4 w-4" />
                      <span>Payments</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="cart" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>My Cart</span>
                    </TabsTrigger>
                    <TabsTrigger 
                      value="profile" 
                      className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors"
                    >
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </TabsTrigger>
                  </>
                )}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-8xl mx-auto py-6 sm:px-6 lg:px-8 bg-slate-100">
        {user.role === 'admin' ? (
          <AdminDashboard activeTab={activeTab} onTabChange={setActiveTab} />
        ) : user.role === 'vendor' ? (
          <VendorDashboard activeTab={activeTab} onTabChange={setActiveTab} />
        ) : (
          <CustomerDashboard activeTab={activeTab} onTabChange={setActiveTab} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
