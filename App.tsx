
import React from 'react';
import { AppProvider, useApp } from './store';
import { UserRole } from './types';
import Auth from './panels/Auth';
import CustomerHome from './panels/Customer/Home';
import AdminDashboard from './panels/Admin/Dashboard';
import RestaurantDashboard from './panels/Restaurant/Dashboard';
import RiderDashboard from './panels/Rider/Dashboard';

const AppContent: React.FC = () => {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Auth />;
  }

  switch (currentUser.role) {
    case UserRole.ADMIN:
      return <AdminDashboard />;
    case UserRole.CUSTOMER:
      return <CustomerHome />;
    case UserRole.RESTAURANT:
      return <RestaurantDashboard />;
    case UserRole.RIDER:
      return <RiderDashboard />;
    default:
      return <Auth />;
  }
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
