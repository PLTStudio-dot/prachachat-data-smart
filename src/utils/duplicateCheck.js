/**
 * ตรวจสอบชื่อซ้ำในระบบ
 * @param {Array} dataList - รายการข้อมูลทั้งหมด
 * @param {Object} newData - ข้อมูลใหม่ที่ต้องการเพิ่ม
 * @returns {Object} - { isDuplicate: boolean, existingData: Object|null }
 */
export const checkDuplicateName = (dataList, newData) => {
  if (!dataList || dataList.length === 0) {
    return {
      isDuplicate: false,
      existingData: null
    };
  }

  const newFullName = createFullName(newData.firstName, newData.lastName);
  
  const existingData = dataList.find(person => {
    const existingFullName = createFullName(person.firstName, person.lastName);
    return normalizeText(existingFullName) === normalizeText(newFullName);
  });

  return {
    isDuplicate: !!existingData,
    existingData: existingData || null
  };
};

/**
 * สร้างชื่อเต็ม (ชื่อ + นามสกุล)
 */
export const createFullName = (firstName, lastName) => {
  return `${firstName || ''} ${lastName || ''}`.trim();
};

/**
 * ทำให้ข้อความเป็นมาตรฐานสำหรับการเปรียบเทียบ
 * - ลบช่องว่างส่วนเกิน
 * - แปลงเป็นตัวพิมพ์เล็ก
 */
export const normalizeText = (text) => {
  if (!text) return '';
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
};

/**
 * ตรวจสอบว่ามีข้อมูลที่คล้ายกัน (Similar Names)
 * @param {Array} dataList - รายการข้อมูลทั้งหมด
 * @param {Object} newData - ข้อมูลใหม่ที่ต้องการเพิ่ม
 * @returns {Array} - รายการชื่อที่คล้ายกัน
 */
export const findSimilarNames = (dataList, newData) => {
  if (!dataList || dataList.length === 0) {
    return [];
  }

  const newFirstName = normalizeText(newData.firstName);
  const newLastName = normalizeText(newData.lastName);

  return dataList.filter(person => {
    const existingFirstName = normalizeText(person.firstName);
    const existingLastName = normalizeText(person.lastName);

    // ตรวจสอบว่าชื่อหรือนามสกุลตรงกัน
    return (
      (existingFirstName === newFirstName && existingLastName !== newLastName) ||
      (existingFirstName !== newFirstName && existingLastName === newLastName)
    );
  });
};

/**
 * สร้างข้อความแจ้งเตือนสำหรับชื่อซ้ำ
 */
export const createDuplicateMessage = (existingData) => {
  if (!existingData) return '';
  
  const fullName = createFullName(existingData.firstName, existingData.lastName);
  return `มีชื่อ "${existingData.title}${fullName}" อยู่ในระบบแล้ว
  
ข้อมูลที่มีอยู่:
- เบอร์โทร: ${existingData.phone}
- เพศ: ${existingData.gender}
- ที่อยู่: ${existingData.address}

กรุณาตรวจสอบข้อมูลอีกครั้ง`;
};

/**
 * ตรวจสอบว่ามีข้อมูลซ้ำหรือไม่ (สำหรับการแก้ไข)
 * @param {Array} dataList - รายการข้อมูลทั้งหมด
 * @param {Object} newData - ข้อมูลที่ต้องการแก้ไข
 * @param {string} currentId - ID ของข้อมูลปัจจุบัน (ไม่ต้องเช็คตัวเอง)
 */
export const checkDuplicateForEdit = (dataList, newData, currentId) => {
  if (!dataList || dataList.length === 0) {
    return {
      isDuplicate: false,
      existingData: null
    };
  }

  const newFullName = createFullName(newData.firstName, newData.lastName);
  
  const existingData = dataList.find(person => {
    // ไม่เช็คกับตัวเอง
    if (person.id === currentId) return false;
    
    const existingFullName = createFullName(person.firstName, person.lastName);
    return normalizeText(existingFullName) === normalizeText(newFullName);
  });

  return {
    isDuplicate: !!existingData,
    existingData: existingData || null
  };
};