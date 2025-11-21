import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  Package,
  ClipboardList,
  DollarSign,
  CreditCard,
  FolderTree,
  Settings,
  Users,
  UserCheck,
  FileText,
  LayoutDashboard,
  User,
  ShoppingCart,
} from 'lucide-react';

interface NavProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

const Nav = ({ activeTab, onTabChange }: NavProps) => {
  const { user } = useAuth();

  if (!user) return null;

  // Admin Navigation - Sidebar
  if (user.role === 'admin') {
    return (
      <Sidebar collapsible="icon" className="border-r">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'dashboard'}
                      onClick={() => onTabChange('dashboard')}
                      tooltip="Dashboard"
                    >
                      <Package className="h-4 w-4" />
                      <span>Dashboard</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'service-requests'}
                      onClick={() => onTabChange('service-requests')}
                      tooltip="Service Requests"
                    >
                      <ClipboardList className="h-4 w-4" />
                      <span>Service Requests</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'vendors'}
                      onClick={() => onTabChange('vendors')}
                      tooltip="Vendors"
                    >
                      <Users className="h-4 w-4" />
                      <span>Vendors</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'customers'}
                      onClick={() => onTabChange('customers')}
                      tooltip="Customers"
                    >
                      <UserCheck className="h-4 w-4" />
                      <span>Customers</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'reports'}
                      onClick={() => onTabChange('reports')}
                      tooltip="Reports"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Reports</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'categories'}
                      onClick={() => onTabChange('categories')}
                      tooltip="Categories"
                    >
                      <FolderTree className="h-4 w-4" />
                      <span>Categories</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeTab === 'settings'}
                      onClick={() => onTabChange('settings')}
                      tooltip="Settings"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
    );
  }

  // Vendor/Customer Navigation - Horizontal Tabs
  return (
    <div className="bg-slate-800 border-b sticky top-16 z-40">
      <div className="container mx-auto">
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
          <TabsList className="h-12 bg-transparent p-0 w-auto justify-start gap-0 overflow-x-auto">
            {user.role === 'vendor' ? (
              <>
                <TabsTrigger
                  value="dashboard"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </TabsTrigger>
                <TabsTrigger
                  value="services"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <Package className="h-4 w-4" />
                  <span>My Services</span>
                </TabsTrigger>
                <TabsTrigger
                  value="requests"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <ClipboardList className="h-4 w-4" />
                  <span>Requests & Deliveries</span>
                </TabsTrigger>
                <TabsTrigger
                  value="payments"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Payments</span>
                </TabsTrigger>
                <TabsTrigger
                  value="profile"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </TabsTrigger>
              </>
            ) : (
              <>
                <TabsTrigger
                  value="dashboard"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </TabsTrigger>
                <TabsTrigger
                  value="browse"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <Package className="h-4 w-4" />
                  <span>Browse Services</span>
                </TabsTrigger>
                <TabsTrigger
                  value="requests"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <ClipboardList className="h-4 w-4" />
                  <span>My Requests</span>
                </TabsTrigger>
                <TabsTrigger
                  value="payments"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <DollarSign className="h-4 w-4" />
                  <span>Payments</span>
                </TabsTrigger>
                <TabsTrigger
                  value="cart"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>My Cart</span>
                </TabsTrigger>
                <TabsTrigger
                  value="profile"
                  className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-300 hover:text-white px-6 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 transition-colors whitespace-nowrap"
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
  );
};

export default Nav;

