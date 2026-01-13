import { STORAGE_KEYS, AUTH_STATUS } from '../utils/constants';

/**
 * เข้าสู่ระบบ
 */
export const login = (password) => {
  try {
    const correctPassword = import.meta.env.VITE_APP_PASSWORD || 'admin123';
    
    if (password === correctPassword) {
      const authData = {
        isAuthenticated: true,
        status: AUTH_STATUS.LOGGED_IN,
        loginTime: new Date().toISOString()
      };
      
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, JSON.stringify(authData));
      
      return {
        success: true,
        message: 'เข้าสู่ระบบสำเร็จ'
      };
    } else {
      return {
        success: false,
        message: 'รหัสผ่านไม่ถูกต้อง'
      };
    }
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
    };
  }
};

/**
 * ออกจากระบบ
 */
export const logout = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    return {
      success: true,
      message: 'ออกจากระบบสำเร็จ'
    };
  } catch (error) {
    console.error('Logout error:', error);
    return {
      success: false,
      message: 'เกิดข้อผิดพลาดในการออกจากระบบ'
    };
  }
};

/**
 * ตรวจสอบสถานะการเข้าสู่ระบบ
 */
export const isAuthenticated = () => {
  try {
    const authData = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    
    if (!authData) {
      return false;
    }
    
    const parsedData = JSON.parse(authData);
    return parsedData.isAuthenticated === true;
  } catch (error) {
    console.error('Auth check error:', error);
    return false;
  }
};

/**
 * ดึงข้อมูล Auth
 */
export const getAuthData = () => {
  try {
    const authData = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    return authData ? JSON.parse(authData) : null;
  } catch (error) {
    console.error('Get auth data error:', error);
    return null;
  }
};

/**
 * ตรวจสอบว่า Session หมดอายุหรือไม่ (ถ้าต้องการ)
 * @param {number} maxAge - อายุสูงสุดของ session (มิลลิวินาที)
 */
export const isSessionExpired = (maxAge = 24 * 60 * 60 * 1000) => {
  try {
    const authData = getAuthData();
    
    if (!authData || !authData.loginTime) {
      return true;
    }
    
    const loginTime = new Date(authData.loginTime).getTime();
    const currentTime = new Date().getTime();
    
    return (currentTime - loginTime) > maxAge;
  } catch (error) {
    console.error('Session check error:', error);
    return true;
  }
};