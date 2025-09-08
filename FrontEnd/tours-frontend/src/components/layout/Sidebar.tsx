import React from 'react';
import { useAuthStore } from '../../stores/authStore';

interface Permission {
  action: string;
  subject: string;
}

const Sidebar: React.FC = () => {
  const { permissions } = useAuthStore();
  
  const canManageUsers = permissions.some((p: Permission) => 
    p.action === 'manage' && p.subject === 'User'
  );
  
  const canManageTours = permissions.some((p: Permission) => 
    ['create', 'read', 'update', 'delete', 'manage'].includes(p.action) && 
    p.subject === 'Tour'
  );

  return (
    <div className="w-64 bg-gray-800 text-white">
      <div className="p-4 text-xl font-semibold">Agencia de Tours</div>
      <nav className="mt-6">
        <div className="px-4 py-2 text-gray-400 text-sm uppercase">Navegación</div>
        
        <a href="#" className="block py-2.5 px-4 rounded hover:bg-gray-700">
          Dashboard
        </a>
        
        {canManageTours && (
          <a href="#tours" className="block py-2.5 px-4 rounded hover:bg-gray-700">
            Tours
          </a>
        )}
        
        <a href="#reportes" className="block py-2.5 px-4 rounded hover:bg-gray-700">
          Reportes
        </a>
        
        {canManageUsers && (
          <a href="#usuarios" className="block py-2.5 px-4 rounded hover:bg-gray-700">
            Usuarios
          </a>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;