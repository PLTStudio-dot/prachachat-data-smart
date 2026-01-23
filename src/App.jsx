import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AutoSync from './components/Common/AutoSync';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AddDataPage from './pages/AddDataPage';
import ViewDataPage from './pages/ViewDataPage';
import CheckDataPage from './pages/CheckDataPage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            {/* หน้า Login (ไม่มี Navbar) */}
            <Route path="/login" element={<LoginPage />} />

            {/* หน้าที่ต้อง Login */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  {/* Auto Sync เมื่อเข้าระบบ */}
                  <AutoSync />
                  
                  <div className="app-layout">
                    <Navbar />
                    <main className="app-main">
                      <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/add-data" element={<AddDataPage />} />
                        <Route path="/view-data" element={<ViewDataPage />} />
                        <Route path="/check-data" element={<CheckDataPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </main>
                    <Footer />
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;