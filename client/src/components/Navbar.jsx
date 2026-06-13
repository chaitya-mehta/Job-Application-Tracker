import { useState, useEffect } from 'react';
import * as FaIcons from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ title }) => {
  const { user } = useAuth();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav className="navbar">
      <div className="nav-title">{title}</div>
      <div className="nav-actions">
        <button 
          className="theme-toggle-btn" 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <FaIcons.FaMoon /> : <FaIcons.FaSun />}
        </button>
        <div style={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.8 }}>
          Hello, {user?.name}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
