import React from 'react';
import { Link } from 'react-router-dom';
import { usePersonalData } from '../hooks/usePersonalData';
import Button from '../components/Common/Button';
import './HomePage.css';

const HomePage = () => {
  const { data, loading } = usePersonalData();

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1 className="home-title">
          ระบบเก็บข้อมูลส่วนบุคคล
        </h1>
        <p className="home-subtitle">
          จัดการข้อมูลส่วนบุคคลอย่างมีประสิทธิภาพและปลอดภัย
        </p>
      </div>

      <div className="home-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3 className="stat-number">
              {loading ? '...' : data.length}
            </h3>
            <p className="stat-label">ข้อมูลทั้งหมด</p>
          </div>
        </div>

        {/* <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3 className="stat-number">100%</h3>
            <p className="stat-label">ความปลอดภัย</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-info">
            <h3 className="stat-number">เร็ว</h3>
            <p className="stat-label">ประมวลผล</p>
          </div>
        </div> */}
      </div>

      <div className="home-actions">
        <div className="action-card">
          <div className="action-icon">➕</div>
          <h3>เพิ่มข้อมูลใหม่</h3>
          <p>บันทึกข้อมูลส่วนบุคคลใหม่เข้าสู่ระบบ</p>
          <Link to="/add-data">
            <Button variant="success" fullWidth>
              เริ่มเพิ่มข้อมูล
            </Button>
          </Link>
        </div>

        <div className="action-card">
          <div className="action-icon">📋</div>
          <h3>ดูข้อมูลทั้งหมด</h3>
          <p>ค้นหา กรอง และจัดการข้อมูลที่มีอยู่</p>
          <Link to="/view-data">
            <Button variant="primary" fullWidth>
              ดูข้อมูล
            </Button>
          </Link>
        </div>
      </div>

      <div className="home-features">
        <h2 className="features-title">คุณสมบัติของระบบ</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🔒</div>
            <h4>ปลอดภัย</h4>
            <p>ข้อมูลของคุณได้รับการป้องกันด้วยระบบ Login</p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">🔍</div>
            <h4>ค้นหาง่าย</h4>
            <p>ค้นหาและกรองข้อมูลได้อย่างรวดเร็ว</p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">⚠️</div>
            <h4>ตรวจสอบซ้ำ</h4>
            <p>ป้องกันการบันทึกข้อมูลซ้ำซ้อน</p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">📱</div>
            <h4>ใช้งานง่าย</h4>
            <p>ออกแบบให้ใช้งานง่าย รองรับทุกอุปกรณ์</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;