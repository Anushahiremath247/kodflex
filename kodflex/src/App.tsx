import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import { authService } from './services/authService';

type AuthMode = 'login' | 'register' | 'authenticated';

function App() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setAuthMode('authenticated');
    }
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setAuthMode('authenticated');
  };

  const handleRegister = () => {
    setAuthMode('login');
  };

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
    setAuthMode('login');
  };

  const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'register' : 'login');
  };

  if (authMode === 'authenticated' && user) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Home user={user} onLogout={handleLogout} />} />
          <Route path="/movie/:movieId" element={<MovieDetails />} />
        </Routes>
      </Router>
    );
  }

  if (authMode === 'register') {
    return (
      <Register
        onRegister={handleRegister}
        onToggleMode={toggleAuthMode}
      />
    );
  }

  return (
    <Login
      onLogin={handleLogin}
      onToggleMode={toggleAuthMode}
    />
  );
}

export default App;
