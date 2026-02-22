import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Orders from './pages/Orders';
import OrderReceipt from './pages/OrderReceipt';
import Suppliers from './pages/Suppliers';
import Warehouses from './pages/Warehouses';
import Users from './pages/Users';
import { auth } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      auth.getProfile()
        .then(res => setUser(res.data))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/" element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" />} />
        <Route path="/inventory" element={user ? <Inventory user={user} setUser={setUser} /> : <Navigate to="/login" />} />
        <Route path="/orders" element={user ? <Orders user={user} setUser={setUser} /> : <Navigate to="/login" />} />
        <Route path="/order-receipt/:id" element={<OrderReceipt />} />
        <Route path="/suppliers" element={user ? <Suppliers user={user} setUser={setUser} /> : <Navigate to="/login" />} />
        <Route path="/warehouses" element={user ? <Warehouses user={user} setUser={setUser} /> : <Navigate to="/login" />} />
        <Route path="/users" element={user ? <Users user={user} setUser={setUser} /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
