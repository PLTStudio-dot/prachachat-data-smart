import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

/**
 * Sidebar Component (ยังไม่ได้ใช้งาน - เตรียมไว้สำหรับอนาคต)
 */
const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>เมนู</h3>
      </div>

      <nav className="sidebar-nav">
        <Link to="/" className="sidebar-link">
          🏠 หน้าแรก
        </Link>
        <Link to="/add-data" className="sidebar-link">
          ➕ เพิ่มข้อมูล
        </Link>
        <Link to="/view-data" className="sidebar-link">
          📋 ดูข้อมูล
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;