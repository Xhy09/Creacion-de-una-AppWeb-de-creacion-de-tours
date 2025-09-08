import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { api } from '../services/api';
import TourModal from './TourModal';

interface Tour {
  id: string;
  nombre: string;
  destino: string;
  descripcion: string;
  precio: number;
  fecha_inicio: string;
}

interface Permission {
  action: string;
  subject: string;
}

const ToursPage: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  
  const { permissions } = useAuthStore();
  
const canCreate = permissions.some((p: Permission) => 
  (p.action === 'create' && p.subject === 'Tour') ||
  (p.action === 'manage' && p.subject === 'all') // ← Añade esta línea
);

const canUpdate = permissions.some((p: Permission) => 
  (p.action === 'update' && p.subject === 'Tour') ||
  (p.action === 'manage' && p.subject === 'all') // ← Añade esta línea
);

const canDelete = permissions.some((p: Permission) => 
  (p.action === 'delete' && p.subject === 'Tour') ||
  (p.action === 'manage' && p.subject === 'all') // ← Añade esta línea
);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      const response = await api.get('/tours');
      setTours(response.data);
    } catch (err: any) {
      setError('Error al cargar los tours');
      console.error('Error fetching tours:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingTour(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tour: Tour) => {
    setEditingTour(tour);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este tour?')) {
      return;
    }

    try {
      await api.delete(`/tours/${id}`);
      setTours(tours.filter(tour => tour.id !== id));
    } catch (err: any) {
      setError('Error al eliminar el tour');
      console.error('Error deleting tour:', err);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingTour(null);
  };

  const handleModalSuccess = () => {
    fetchTours();
    handleModalClose();
  };

  if (loading) {
    return <div className="text-center py-8">Cargando tours...</div>;
  }

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Gestión de Tours</h2>
        {canCreate && (
          <button
            onClick={handleCreate}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Crear Tour
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="bg-white shadow-md rounded overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Destino
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Precio
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fecha de Inicio
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tours.map((tour) => (
              <tr key={tour.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{tour.nombre}</div>
                  <div className="text-sm text-gray-500">{tour.descripcion}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {tour.destino}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${tour.precio}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(tour.fecha_inicio).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {canUpdate && (
                    <button
                      onClick={() => handleEdit(tour)}
                      className="text-indigo-600 hover:text-indigo-900 mr-4"
                    >
                      Editar
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(tour.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tours.length === 0 && !loading && (
        <div className="text-center py-8 text-gray-500">
          No hay tours disponibles
        </div>
      )}

      {isModalOpen && (
        <TourModal
          tour={editingTour}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  );
};

export default ToursPage;