import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const location = useLocation();

  useEffect(() => {
    // Check if user is logged in on component mount and when location changes
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
      setIsLoggedIn(true);
      try {
        const parsedUser = JSON.parse(user);
        setUserName(parsedUser.name);
      } catch (e) {
        console.error('Error parsing user data');
      }
    } else {
      setIsLoggedIn(false);
      setUserName('');
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUserName('');
    // Navigate to dashboard will happen through useNavigate in the page component
    window.location.href = '/';
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">🚜 AgriRent</Link>
        </div>

        {!isLoggedIn ? (
          // Not logged in - show Login and Register
          <ul className="navbar-menu">
            <li className="navbar-item">
              <Link to="/" className={`navbar-link ${isActive('/')}`}>
                Dashboard
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/login" className={`navbar-link ${isActive('/login')}`}>
                Login
              </Link>
            </li>
            <li className="navbar-item">
              <Link
                to="/register"
                className={`navbar-link ${isActive('/register')}`}
              >
                Register
              </Link>
            </li>
          </ul>
        ) : (
          // Logged in - show menu options and logout
          <ul className="navbar-menu">
            <li className="navbar-item">
              <Link to="/" className={`navbar-link ${isActive('/')}`}>
                Dashboard
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/machinery-list" className={`navbar-link ${isActive('/machinery-list')}`}>
                Machinery List
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/add-machinery" className={`navbar-link ${isActive('/add-machinery')}`}>
                Add Machinery
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/my-rentals" className={`navbar-link ${isActive('/my-rentals')}`}>
                My Rentals
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/my-machineries" className={`navbar-link ${isActive('/my-machineries')}`}>
                My Equipment
              </Link>
            </li>
            <li className="navbar-item navbar-user">
              <span className="user-name">👤 {userName}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
