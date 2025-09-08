import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import ToursPage from '../ToursPage';
import { useAuthStore } from '../../stores/authStore';

const PrivateLayout: React.FC = () => {
  const { user } = useAuthStore();
  
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <p className="mt-2 text-sm text-gray-600">
              Bienvenido/a, {user?.email}
            </p>
            
            <ToursPage />
          </div>
        </main>
      </div>
    </div>
  );
};

export default PrivateLayout;