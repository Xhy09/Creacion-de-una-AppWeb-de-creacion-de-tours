import React from 'react';
import { useAuthStore } from './stores/authStore';
import Login from './components/Login';
import PrivateLayout from './components/layout/PrivateLayout';

function App() {
  const { user, token } = useAuthStore();
  
  console.log('🔄 App render - user:', user, 'token:', token);
  
  return (
    <div className="App">
      {!user || !token ? <Login /> : <PrivateLayout />}
    </div>
  );
}

export default App;