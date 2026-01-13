import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

/**
 * ProtectedRoute - ป้องกันหน้าที่ต้องการการ Login
 * ถ้ายังไม่ได้ Login จะ redirect ไปหน้า Login
 */
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading } = useAuth();

  // แสดง Loading ขณะตรวจสอบสถานะ
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontSize: '18px',
        color: '#667eea',
        fontFamily: 'Noto Sans Thai, sans-serif'
      }}>
        กำลังโหลด...
      </div>
    );
  }

  // ถ้ายังไม่ Login ให้ redirect ไปหน้า Login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // ถ้า Login แล้ว แสดงหน้าที่ต้องการ
  return children;
};

export default ProtectedRoute;