import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '../services/api';

interface User {
  id: number;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  permissions: any[];
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setAuthData: (user: User, token: string, permissions: any[]) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      permissions: [],
      
login: async (email: string, password: string) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    console.log('✅ Respuesta completa del login:', response.data); // ← Añade esto
    
    const { user, token, permissions } = response.data;
    console.log('✅ Permisos recibidos:', permissions); // ← Y esto
    
    set({ user, token, permissions: permissions || [] });
  } catch (error: any) {
    console.error('Login failed:', error);
    throw error;
  }
},
      
      logout: () => {
        set({ user: null, token: null, permissions: [] });
      },
      
      setAuthData: (user: User, token: string, permissions: any[]) => {
        set({ user, token, permissions });
      }
    }),
    {
      name: 'auth-storage',
    }
  )
);