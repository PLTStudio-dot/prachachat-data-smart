import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout as logoutService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import Button from '../Common/Button';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    const result = logoutService();
    if (result.success) {
      logout(); // อัพเดท Context
      navigate('/login'); // ไปหน้า Login
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📊 ระบบเก็บข้อมูลส่วนบุคคล
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            หน้าแรก
          </Link>
          <Link to="/add-data" className="navbar-link">
            เพิ่มข้อมูล
          </Link>
          <Link to="/view-data" className="navbar-link">
            ดูข้อมูล
          </Link>
          <Link to="/check-data" className="navbar-link">
            ตรวจสอบข้อมูล
          </Link>
        </div>

        <div className="navbar-actions">
          <Button 
            variant="outline" 
            size="small" 
            onClick={handleLogout}
          >
            ออกจากระบบ
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;