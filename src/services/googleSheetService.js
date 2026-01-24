/**
 * Google Sheets Service - Full CRUD Support with CORS Fix
 * ใช้ GET requests แทน POST เพื่อหลีกเลี่ยง CORS issues
 * รองรับ 8 คอลัมน์: ID, คำนำหน้า, ชื่อ, นามสกุล, เบอร์โทร, เพศ, ที่อยู่, หน่วย
 */

const GOOGLE_SHEET_API_KEY = import.meta.env.VITE_GOOGLE_SHEET_API_KEY;
const GOOGLE_SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID;
const SHEET_NAME = import.meta.env.VITE_SHEET_NAME || 'Data01';
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL; // Web App URL

// ตรวจสอบว่าตั้งค่าครบหรือยัง
export const isGoogleSheetConfigured = () => {
  return !!(GOOGLE_SHEET_API_KEY && GOOGLE_SHEET_ID);
};

// ตรวจสอบว่ามี Apps Script URL หรือไม่
export const isWriteEnabled = () => {
  return !!APPS_SCRIPT_URL;
};

/**
 * ดึงข้อมูลทั้งหมดจาก Google Sheet (Read-only ผ่าน API Key)
 */
export const fetchAllDataFromSheet = async () => {
  try {
    if (!isGoogleSheetConfigured()) {
      return {
        success: false,
        error: 'Google Sheet API ยังไม่ได้ตั้งค่า กรุณาตั้งค่าใน .env'
      };
    }

    const range = `${SHEET_NAME}!A:H`; // 8 คอลัมน์
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/${range}?key=${GOOGLE_SHEET_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message);
    }
    
    const rows = data.values || [];
    
    if (rows.length === 0) {
      return {
        success: true,
        data: [],
        message: 'ไม่มีข้อมูลใน Google Sheet'
      };
    }
    
    const dataRows = rows.slice(1); // ข้ามแถวแรก (header)
    
    const formattedData = dataRows.map((row, index) => {
      return {
        id: row[0] || `sheet-${Date.now()}-${index}`,
        title: row[1] || '',
        firstName: row[2] || '',
        lastName: row[3] || '',
        phone: row[4] || '',
        gender: row[5] || '',
        address: row[6] || '',
        unit: row[7] || '',
        source: 'google_sheet'
      };
    });
    
    return {
      success: true,
      data: formattedData,
      message: `ดึงข้อมูล ${formattedData.length} รายการสำเร็จ`
    };
  } catch (error) {
    console.error('Error fetching data from Google Sheet:', error);
    return {
      success: false,
      error: error.message || 'เกิดข้อผิดพลาดในการดึงข้อมูล'
    };
  }
};

/**
 * เพิ่มข้อมูลลง Google Sheet ผ่าน Apps Script
 * ✅ ใช้ GET request เพื่อหลีกเลี่ยง CORS
 */
export const addDataToSheet = async (data) => {
  try {
    if (!isWriteEnabled()) {
      console.warn('Apps Script URL not configured. Skipping write to Google Sheet.');
      return {
        success: false,
        error: 'ยังไม่ได้ตั้งค่า Apps Script URL (การเขียนข้อมูลไม่พร้อมใช้งาน)'
      };
    }

    // ใช้ GET request แทน POST เพื่อหลีกเลี่ยง CORS
    const params = new URLSearchParams({
      action: 'add',
      id: data.id || Date.now().toString(),
      title: data.title || '',
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      phone: data.phone || '',
      gender: data.gender || '',
      address: data.address || '',
      unit: data.unit || ''
    });

    const url = `${APPS_SCRIPT_URL}?${params.toString()}`;
    
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow'
    });
    
    const result = await response.json();
    
    if (result.error) {
      throw new Error(result.error);
    }
    
    return {
      success: true,
      data: result.data,
      message: 'เพิ่มข้อมูลลง Google Sheet สำเร็จ'
    };
  } catch (error) {
    console.error('Error adding data to Google Sheet:', error);
    return {
      success: false,
      error: error.message || 'เกิดข้อผิดพลาดในการเพิ่มข้อมูล'
    };
  }
};

/**
 * อัพเดทข้อมูลใน Google Sheet ผ่าน Apps Script
 * ✅ ใช้ GET request เพื่อหลีกเลี่ยง CORS
 */
export const updateDataInSheet = async (id, data) => {
  try {
    if (!isWriteEnabled()) {
      console.warn('Apps Script URL not configured. Skipping write to Google Sheet.');
      return {
        success: false,
        error: 'ยังไม่ได้ตั้งค่า Apps Script URL (การเขียนข้อมูลไม่พร้อมใช้งาน)'
      };
    }

    // ใช้ GET request แทน POST
    const params = new URLSearchParams({
      action: 'update',
      id: id,
      title: data.title || '',
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      phone: data.phone || '',
      gender: data.gender || '',
      address: data.address || '',
      unit: data.unit || ''
    });

    const url = `${APPS_SCRIPT_URL}?${params.toString()}`;
    
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow'
    });
    
    const result = await response.json();
    
    if (result.error) {
      throw new Error(result.error);
    }
    
    return {
      success: true,
      data: result.data,
      message: 'อัพเดทข้อมูลใน Google Sheet สำเร็จ'
    };
  } catch (error) {
    console.error('Error updating data in Google Sheet:', error);
    return {
      success: false,
      error: error.message || 'เกิดข้อผิดพลาดในการอัพเดทข้อมูล'
    };
  }
};

/**
 * ลบข้อมูลจาก Google Sheet ผ่าน Apps Script
 * ✅ ใช้ GET request เพื่อหลีกเลี่ยง CORS
 */
export const deleteDataFromSheet = async (id) => {
  try {
    if (!isWriteEnabled()) {
      console.warn('Apps Script URL not configured. Skipping write to Google Sheet.');
      return {
        success: false,
        error: 'ยังไม่ได้ตั้งค่า Apps Script URL (การเขียนข้อมูลไม่พร้อมใช้งาน)'
      };
    }

    // ใช้ GET request แทน POST
    const params = new URLSearchParams({
      action: 'delete',
      id: id
    });

    const url = `${APPS_SCRIPT_URL}?${params.toString()}`;
    
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow'
    });
    
    const result = await response.json();
    
    if (result.error) {
      throw new Error(result.error);
    }
    
    return {
      success: true,
      message: 'ลบข้อมูลจาก Google Sheet สำเร็จ'
    };
  } catch (error) {
    console.error('Error deleting data from Google Sheet:', error);
    return {
      success: false,
      error: error.message || 'เกิดข้อผิดพลาดในการลบข้อมูล'
    };
  }
};

/**
 * ซิงค์ข้อมูลจาก Google Sheet ไปยัง Local Storage
 */
export const syncFromGoogleSheet = async () => {
  try {
    const result = await fetchAllDataFromSheet();
    
    if (result.success) {
      // บันทึกลง Local Storage
      localStorage.setItem('personal_data_list', JSON.stringify(result.data));
      
      return {
        success: true,
        data: result.data,
        message: `ซิงค์ข้อมูล ${result.data.length} รายการสำเร็จ`
      };
    } else {
      return result;
    }
  } catch (error) {
    console.error('Error syncing from Google Sheet:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * ตรวจสอบสถานะการเชื่อมต่อ
 */
export const testConnection = async () => {
  try {
    if (!isGoogleSheetConfigured()) {
      return {
        success: false,
        error: 'ยังไม่ได้ตั้งค่า API Key และ Sheet ID'
      };
    }

    const range = `${SHEET_NAME}!A1:A1`;
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/${range}?key=${GOOGLE_SHEET_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message);
    }
    
    return {
      success: true,
      message: 'เชื่อมต่อ Google Sheet สำเร็จ' + (isWriteEnabled() ? ' (รองรับการเขียนข้อมูล)' : ' (อ่านอย่างเดียว)')
    };
  } catch (error) {
    console.error('Connection test failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * สร้าง Template Header สำหรับ Google Sheet
 */
export const getSheetHeaderTemplate = () => {
  return ['ID', 'คำนำหน้า', 'ชื่อ', 'นามสกุล', 'เบอร์โทร', 'เพศ', 'ที่อยู่', 'หน่วย'];
};