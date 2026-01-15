import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { auth } from './firebase/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import Home from './pages/Home';
import CodeDetail from './pages/CodeDetail';
import Login from './pages/Admin/Login';
import Dashboard from './pages/Admin/Dashboard';
import AddCode from './pages/Admin/AddCode';
import EditCode from './pages/Admin/EditCode';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/code/:id" element={<CodeDetail />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/admin/add" element={<PrivateRoute><AddCode /></PrivateRoute>} />
        <Route path="/admin/edit/:id" element={<PrivateRoute><EditCode /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
