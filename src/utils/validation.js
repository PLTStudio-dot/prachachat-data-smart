import { VALIDATION } from './constants';

/**
 * ตรวจสอบว่าข้อมูลไม่เป็นค่าว่าง
 */
export const isNotEmpty = (value) => {
  return value !== null && value !== undefined && value.trim() !== '';
};

/**
 * ตรวจสอบรูปแบบเบอร์โทรศัพท์
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;
  return VALIDATION.PHONE_PATTERN.test(phone);
};

/**
 * ตรวจสอบฟอร์มข้อมูลส่วนบุคคล
 */
export const validatePersonalData = (formData) => {
  const errors = {};

  // ตรวจสอบคำนำหน้า
  if (!isNotEmpty(formData.title)) {
    errors.title = 'กรุณาเลือกคำนำหน้า';
  }

  // ตรวจสอบชื่อ
  if (!isNotEmpty(formData.firstName)) {
    errors.firstName = 'กรุณากรอกชื่อ';
  }

  // ตรวจสอบนามสกุล
  if (!isNotEmpty(formData.lastName)) {
    errors.lastName = 'กรุณากรอกนามสกุล';
  }

  // ตรวจสอบเบอร์โทรศัพท์
  if (!isNotEmpty(formData.phone)) {
    errors.phone = 'กรุณากรอกเบอร์โทรศัพท์';
  } else if (!isValidPhone(formData.phone)) {
    errors.phone = VALIDATION.PHONE_MESSAGE;
  }

  // ตรวจสอบเพศ
  if (!isNotEmpty(formData.gender)) {
    errors.gender = 'กรุณาเลือกเพศ';
  }

  // ตรวจสอบที่อยู่
  if (!isNotEmpty(formData.address)) {
    errors.address = 'กรุณากรอกที่อยู่';
  }

  // ตรวจสอบหน่วย
  if (!isNotEmpty(formData.unit)) {
    errors.unit = 'กรุณาเลือกหน่วย';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * ตรวจสอบรหัสผ่าน
 */
export const validatePassword = (password) => {
  if (!password) {
    return {
      isValid: false,
      error: 'กรุณากรอกรหัสผ่าน'
    };
  }

  if (password.length < 4) {
    return {
      isValid: false,
      error: 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร'
    };
  }

  return {
    isValid: true,
    error: null
  };
};

/**
 * ทำความสะอาดข้อมูลก่อนบันทึก
 */
export const sanitizeData = (formData) => {
  return {
    title: formData.title?.trim() || '',
    firstName: formData.firstName?.trim() || '',
    lastName: formData.lastName?.trim() || '',
    phone: formData.phone?.trim() || '',
    gender: formData.gender?.trim() || '',
    address: formData.address?.trim() || '',
    unit: formData.unit?.trim() || ''
  };
};