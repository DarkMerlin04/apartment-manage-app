import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          🏠 Rental Manager
        </Link>
      </div>

      <div className="navbar-menu">
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/properties" className="nav-link">Properties</Link>
        <Link to="/payments" className="nav-link">Payments</Link>
        <Link to="/maintenance" className="nav-link">Maintenance</Link>
      </div>

      <div className="navbar-right">
        <span className="user-name">{user.firstName || user.email}</span>
        <Link to="/profile" className="nav-link">Profile</Link>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
