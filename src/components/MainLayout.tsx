import React from 'react';
import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import { useAuth } from '@/context/AuthContext';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  layoutType: 'public' | 'registered';
  activeTab?: string;
  onTabChange?: (value: string) => void;
}

const MainLayout = ({ children, layoutType, activeTab, onTabChange }: MainLayoutProps) => {
  const { user } = useAuth();

  // Public Layout
  if (layoutType === 'public') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    );
  }

  // Registered Layout
  if (!user) {
    return null; // Should redirect to login, but handled by Dashboard component
  }

  // Admin Layout - with Sidebar
  if (user.role === 'admin') {
    return (
      <SidebarProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <div className="flex flex-1">
            <Nav activeTab={activeTab || 'dashboard'} onTabChange={onTabChange || (() => {})} />
            <SidebarInset className="flex-1">
              <main className="max-w-8xl mx-auto py-6 sm:px-6 lg:px-8 bg-slate-100 flex-1">
                {children}
              </main>
            </SidebarInset>
          </div>
        </div>
      </SidebarProvider>
    );
  }

  // Vendor/Customer Layout - with Horizontal Tabs
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Nav activeTab={activeTab || 'dashboard'} onTabChange={onTabChange || (() => {})} />
      <main className="max-w-8xl mx-auto py-6 sm:px-6 lg:px-8 bg-slate-100 flex-1">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;

