import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <button onClick={() => navigate('/feed')}>Feed</button>
      <button onClick={() => navigate('/profile')}>Profile</button>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
