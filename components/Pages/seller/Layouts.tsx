import React from 'react';
import DashboardSideBar from '@/components/Shared/dashboards/page';
import { useIsMobile } from '@/core/constant';
import { sellerDashboardPage } from '@/core/navigationConstants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const isMobile = useIsMobile();

  return (
    <div className="flex">
      {!isMobile && (
        <nav className="mr-4">
        <DashboardSideBar tabsAndPathData={sellerDashboardPage} />
        </nav>
      )}
      <main className='w-full overflow-auto'>{children}</main>
    </div>
  );
};

export default Layout;
