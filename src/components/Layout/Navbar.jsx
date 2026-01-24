import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout as logoutService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import Button from '../Common/Button';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    const result = logoutService();
    if (result.success) {
      logout(); // อัพเดท Context
      navigate('/login'); // ไปหน้า Login
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          📊 ระบบเก็บข้อมูลส่วนบุคคล
        </Link>

        {/* Hamburger Button */}
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menu */}
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link" onClick={closeMenu}>
            🏠 หน้าแรก
          </Link>
          <Link to="/add-data" className="navbar-link" onClick={closeMenu}>
            ➕ เพิ่มข้อมูล
          </Link>
          <Link to="/view-data" className="navbar-link" onClick={closeMenu}>
            📋 ดูข้อมูล
          </Link>
          <Link to="/check-data" className="navbar-link" onClick={closeMenu}>
            🔍 ตรวจสอบสิทธิ์
          </Link>

          <div className="navbar-actions">
            <Button 
              variant="outline" 
              size="small" 
              onClick={() => {
                handleLogout();
                closeMenu();
              }}
            >
              🚪 ออกจากระบบ
            </Button>
          </div>
        </div>

        {/* Overlay สำหรับ Mobile */}
        {isMenuOpen && (
          <div className="navbar-overlay" onClick={closeMenu}></div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;