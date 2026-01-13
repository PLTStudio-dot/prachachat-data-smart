import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService } from '../../services/authService';
import { validatePassword } from '../../utils/validation';
import { useAuth } from '../../hooks/useAuth';
import Button from '../Common/Button';
import Input from '../Common/Input';
import './Login.css';

const Login = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // ตรวจสอบรหัสผ่าน
    const validation = validatePassword(password);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setLoading(true);

    // Login
    const result = loginService(password);
    
    if (result.success) {
      login(); // อัพเดท Context
      navigate('/'); // ไปหน้าแรก
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>🔐 เข้าสู่ระบบ</h1>
          <p>ระบบเก็บข้อมูลส่วนบุคคล</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <Input
            label="รหัสผ่าน"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="กรุณากรอกรหัสผ่าน"
            required
            error={error}
          />

          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            disabled={loading}
          >
            {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </Button>
        </form>

        <div className="login-footer">
          <p className="login-hint">💡 รหัสผ่านเริ่มต้น: admin123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;