import { Outlet, useOutlet } from 'react-router-dom';
import AppSidebar from '@/components/AppSidebar';
import { ReactNode } from 'react';

const DashboardLayout = ({ children }: { children?: ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
          {children || <Outlet />}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
