/**
 * Check Data Service - สำหรับจัดการข้อมูล Data02 (ผู้มีสิทธิ์เลือกตั้ง)
 */

const GOOGLE_SHEET_API_KEY = import.meta.env.VITE_GOOGLE_SHEET_API_KEY;
const GOOGLE_SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID;
const CHECK_SHEET_NAME = import.meta.env.VITE_CHECK_SHEET_NAME || 'Data02';
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;

// Local Storage Key
const STORAGE_KEY = 'check_data_list';

/**
 * ตรวจสอบว่าตั้งค่าครบหรือยัง
 */
export const isCheckDataConfigured = () => {
  return !!(GOOGLE_SHEET_API_KEY && GOOGLE_SHEET_ID && CHECK_SHEET_NAME);
};

/**
 * ดึงข้อมูลทั้งหมดจาก Google Sheet (Data02)
 */
export const fetchCheckDataFromSheet = async () => {
  try {
    if (!isCheckDataConfigured()) {
      return {
        success: false,
        error: 'Google Sheet API ยังไม่ได้ตั้งค่า'
      };
    }

    const range = `${CHECK_SHEET_NAME}!A:G`;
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
    
    const formattedData = dataRows
      .filter(row => row[4] && row[4].toString().trim()) // มีชื่อ
      .map((row, index) => {
        return {
          id: row[0] || `check-${Date.now()}-${index}`,
          unit: row[1] || '',           // หน่วยที่
          houseNo: row[2] || '',         // เลขบ้าน
          idCard: row[3] || '',          // เลขบัตร
          name: row[4] || '',            // ชื่อ-สกุล
          gender: row[5] || '',          // เพศ
          order: row[6] || '',           // ลำดับที่
          source: 'google_sheet'
        };
      });
    
    return {
      success: true,
      data: formattedData,
      message: `ดึงข้อมูล ${formattedData.length} รายการสำเร็จ`
    };
  } catch (error) {
    console.error('Error fetching check data from Google Sheet:', error);
    return {
      success: false,
      error: error.message || 'เกิดข้อผิดพลาดในการดึงข้อมูล'
    };
  }
};

/**
 * ค้นหาข้อมูลจาก Google Sheet
 */
export const searchCheckData = async (searchText, searchType = 'name') => {
  try {
    if (!APPS_SCRIPT_URL) {
      // ถ้าไม่มี Apps Script URL ให้ค้นหาจาก Local Storage
      return searchCheckDataLocal(searchText, searchType);
    }

    const params = new URLSearchParams({
      action: 'search',
      sheetName: CHECK_SHEET_NAME,
      searchText: searchText,
      searchType: searchType
    });

    const url = `${APPS_SCRIPT_URL}?${params.toString()}`;
    
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow'
    });
    
    const result = await response.json();
    
    return result;
  } catch (error) {
    console.error('Error searching check data:', error);
    // ถ้า API ล้มเหลว ลองค้นหาจาก Local Storage
    return searchCheckDataLocal(searchText, searchType);
  }
};

/**
 * ค้นหาข้อมูลจาก Local Storage (Fallback)
 */
const searchCheckDataLocal = (searchText, searchType = 'name') => {
  try {
    const data = getAllCheckData();
    
    if (!searchText || searchText.trim() === '') {
      return {
        success: false,
        error: 'กรุณากรอกข้อมูลที่ต้องการค้นหา'
      };
    }

    const searchLower = searchText.toLowerCase().trim();
    const results = data.filter(person => {
      if (searchType === 'name') {
        const fullName = person.name.toLowerCase();
        return fullName.includes(searchLower);
      } else if (searchType === 'idCard') {
        const idCard = person.idCard ? person.idCard.trim() : '';
        return idCard === searchText.trim();
      }
      return false;
    });

    return {
      success: true,
      found: results.length > 0,
      count: results.length,
      data: results,
      message: results.length > 0 
        ? `พบข้อมูล ${results.length} รายการ`
        : 'ไม่พบข้อมูลที่ค้นหา'
    };
  } catch (error) {
    console.error('Error searching local check data:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * ดึงข้อมูลทั้งหมดจาก Local Storage
 */
export const getAllCheckData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting check data:', error);
    return [];
  }
};

/**
 * บันทึกข้อมูลลง Local Storage
 */
export const saveCheckData = (dataList) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataList));
    return { success: true };
  } catch (error) {
    console.error('Error saving check data:', error);
    return { success: false, error: error.message };
  }
};

/**
 * ซิงค์ข้อมูลจาก Google Sheet ไปยัง Local Storage
 */
export const syncCheckData = async () => {
  try {
    const result = await fetchCheckDataFromSheet();
    
    if (result.success) {
      // บันทึกลง Local Storage
      saveCheckData(result.data);
      
      return {
        success: true,
        data: result.data,
        message: `ซิงค์ข้อมูล ${result.data.length} รายการสำเร็จ`
      };
    } else {
      return result;
    }
  } catch (error) {
    console.error('Error syncing check data:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * นับจำนวนคนในแต่ละหน่วย
 */
export const getUnitStats = () => {
  try {
    const data = getAllCheckData();
    const stats = {};
    
    data.forEach(person => {
      const unit = person.unit || 'ไม่ระบุหน่วย';
      stats[unit] = (stats[unit] || 0) + 1;
    });
    
    return {
      success: true,
      stats: stats,
      total: data.length
    };
  } catch (error) {
    console.error('Error getting unit stats:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * ล้างข้อมูลทั้งหมด
 */
export const clearAllCheckData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return { success: true };
  } catch (error) {
    console.error('Error clearing check data:', error);
    return { success: false, error: error.message };
  }
};