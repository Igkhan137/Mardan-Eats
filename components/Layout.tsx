
import React from 'react';
import { useApp } from '../store';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const { currentUser, setCurrentUser } = useApp();

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 sticky top-0 bg-white z-40 border-b">
        <div>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Delivery to</p>
          <div className="flex items-center gap-1">
            <span className="text-rose-600">📍</span>
            <span className="text-sm font-bold">Mardan City, PK</span>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
          {currentUser?.name.charAt(0)}
        </div>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar for Desktop */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r h-screen sticky top-0">
          <div className="p-6">
            <h1 className="text-2xl font-black text-rose-600 tracking-tighter italic">MARDAN<span className="text-gray-900 not-italic">EATS</span></h1>
            <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-widest">{currentUser?.role} PORTAL</p>
          </div>
          
          <nav className="flex-1 px-4 space-y-1">
            <NavItem label="Explore" active />
            {currentUser?.role === UserRole.ADMIN && (
              <>
                <NavItem label="Restaurants" />
                <NavItem label="Customers" />
                <NavItem label="Riders" />
                <NavItem label="All Orders" />
              </>
            )}
            {currentUser?.role === UserRole.CUSTOMER && (
              <>
                <NavItem label="My Orders" />
                <NavItem label="Favorites" />
                <NavItem label="Profile" />
              </>
            )}
            {currentUser?.role === UserRole.RESTAURANT && (
              <>
                <NavItem label="Menu" />
                <NavItem label="Live Orders" />
                <NavItem label="Earnings" />
              </>
            )}
            {currentUser?.role === UserRole.RIDER && (
              <>
                <NavItem label="Active Tasks" />
                <NavItem label="Earnings" />
              </>
            )}
          </nav>

          <div className="p-4 border-t">
            <button 
              onClick={handleLogout}
              className="w-full py-2 text-gray-500 hover:text-rose-600 text-sm font-medium transition text-left px-4"
            >
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 pb-20 md:pb-8">
          <div className="max-w-6xl mx-auto px-4 py-6 md:px-8">
            {title && (
              <header className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              </header>
            )}
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation (Zomato Style) */}
      {currentUser?.role === UserRole.CUSTOMER && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-3 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
          <MobileNavItem icon="🏠" label="Home" active />
          <MobileNavItem icon="🛍️" label="Orders" />
          <MobileNavItem icon="❤️" label="Dining" />
          <MobileNavItem icon="👤" label="Profile" />
        </nav>
      )}
    </div>
  );
};

const NavItem = ({ label, active = false }: { label: string; active?: boolean }) => (
  <button
    className={`w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition ${
      active ? 'bg-rose-50 text-rose-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    {label}
  </button>
);

const MobileNavItem = ({ icon, label, active = false }: { icon: string; label: string; active?: boolean }) => (
  <button className={`flex flex-col items-center gap-1 ${active ? 'text-rose-600' : 'text-gray-400'}`}>
    <span className="text-xl">{icon}</span>
    <span className="text-[10px] font-bold uppercase">{label}</span>
  </button>
);

export default Layout;
