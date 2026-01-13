// ค่าคงที่สำหรับระบบ
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'ระบบเก็บข้อมูลส่วนบุคคล';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

// คำนำหน้าชื่อ
export const TITLE_OPTIONS = [
  { value: 'นาย', label: 'นาย' },
  { value: 'นาง', label: 'นาง' },
  { value: 'นางสาว', label: 'นางสาว' },
  { value: 'เด็กชาย', label: 'เด็กชาย' },
  { value: 'เด็กหญิง', label: 'เด็กหญิง' }
];

// เพศ
export const GENDER_OPTIONS = [
  { value: 'ชาย', label: 'ชาย' },
  { value: 'หญิง', label: 'หญิง' },
  { value: 'ไม่ระบุ', label: 'ไม่ระบุ' }
];

// สถานะการ Login
export const AUTH_STATUS = {
  LOGGED_IN: 'LOGGED_IN',
  LOGGED_OUT: 'LOGGED_OUT'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  PERSONAL_DATA: 'personal_data_list'
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  ADD_DATA: '/add-data',
  VIEW_DATA: '/view-data'
};

// ข้อความแจ้งเตือน
export const MESSAGES = {
  LOGIN_SUCCESS: 'เข้าสู่ระบบสำเร็จ',
  LOGIN_FAILED: 'รหัสผ่านไม่ถูกต้อง',
  LOGOUT_SUCCESS: 'ออกจากระบบสำเร็จ',
  ADD_SUCCESS: 'เพิ่มข้อมูลสำเร็จ',
  ADD_FAILED: 'เพิ่มข้อมูลไม่สำเร็จ',
  DUPLICATE_NAME: 'มีชื่อนี้ในระบบแล้ว กรุณาตรวจสอบข้อมูล',
  DELETE_SUCCESS: 'ลบข้อมูลสำเร็จ',
  UPDATE_SUCCESS: 'แก้ไขข้อมูลสำเร็จ',
  REQUIRED_FIELD: 'กรุณากรอกข้อมูลให้ครบถ้วน'
};

// Validation Rules
export const VALIDATION = {
  PHONE_PATTERN: /^[0-9]{9,10}$/,
  PHONE_MESSAGE: 'หมายเลขโทรศัพท์ต้องเป็นตัวเลข 9-10 หลัก'
};