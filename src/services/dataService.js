import { STORAGE_KEYS } from '../utils/constants';
import { 
  addDataToSheet, 
  updateDataInSheet, 
  deleteDataFromSheet,
  isWriteEnabled 
} from './googleSheetService';

/**
 * ดึงข้อมูลทั้งหมดจาก Local Storage
 */
export const getAllData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PERSONAL_DATA);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting data:', error);
    return [];
  }
};

/**
 * บันทึกข้อมูลลง Local Storage
 */
export const saveData = (dataList) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PERSONAL_DATA, JSON.stringify(dataList));
    return { success: true };
  } catch (error) {
    console.error('Error saving data:', error);
    return { success: false, error: error.message };
  }
};

/**
 * เพิ่มข้อมูลใหม่ (Local + Google Sheet)
 */
export const addPersonalData = async (newData) => {
  try {
    const dataList = getAllData();
    
    // สร้าง ID ใหม่
    const newId = Date.now().toString();
    const dataWithId = {
      id: newId,
      ...newData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // เพิ่มข้อมูลใหม่ใน Local Storage
    dataList.push(dataWithId);
    const result = saveData(dataList);
    
    if (!result.success) {
      return { success: false, error: result.error };
    }
    
    // พยายามเขียนลง Google Sheet (ถ้าตั้งค่าไว้)
    if (isWriteEnabled()) {
      const sheetResult = await addDataToSheet(dataWithId);
      if (!sheetResult.success) {
        console.warn('Failed to add to Google Sheet:', sheetResult.error);
        // ไม่ต้อง return error เพราะข้อมูลบันทึกใน Local Storage แล้ว
      }
    }
    
    return { success: true, data: dataWithId };
    
  } catch (error) {
    console.error('Error adding data:', error);
    return { success: false, error: error.message };
  }
};

/**
 * อัพเดทข้อมูล (Local + Google Sheet)
 */
export const updatePersonalData = async (id, updatedData) => {
  try {
    const dataList = getAllData();
    const index = dataList.findIndex(item => item.id === id);
    
    if (index === -1) {
      return { success: false, error: 'ไม่พบข้อมูล' };
    }
    
    // อัพเดทข้อมูลใน Local Storage
    dataList[index] = {
      ...dataList[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    
    const result = saveData(dataList);
    
    if (!result.success) {
      return { success: false, error: result.error };
    }
    
    // พยายามอัพเดทใน Google Sheet (ถ้าตั้งค่าไว้)
    if (isWriteEnabled()) {
      const sheetResult = await updateDataInSheet(id, updatedData);
      if (!sheetResult.success) {
        console.warn('Failed to update in Google Sheet:', sheetResult.error);
        // ไม่ต้อง return error เพราะข้อมูลอัพเดทใน Local Storage แล้ว
      }
    }
    
    return { success: true, data: dataList[index] };
    
  } catch (error) {
    console.error('Error updating data:', error);
    return { success: false, error: error.message };
  }
};

/**
 * ลบข้อมูล (Local + Google Sheet)
 */
export const deletePersonalData = async (id) => {
  try {
    const dataList = getAllData();
    const filteredData = dataList.filter(item => item.id !== id);
    
    if (filteredData.length === dataList.length) {
      return { success: false, error: 'ไม่พบข้อมูลที่ต้องการลบ' };
    }
    
    // บันทึกข้อมูลที่ลบแล้วใน Local Storage
    const result = saveData(filteredData);
    
    if (!result.success) {
      return { success: false, error: result.error };
    }
    
    // พยายามลบจาก Google Sheet (ถ้าตั้งค่าไว้)
    if (isWriteEnabled()) {
      const sheetResult = await deleteDataFromSheet(id);
      if (!sheetResult.success) {
        console.warn('Failed to delete from Google Sheet:', sheetResult.error);
        // ไม่ต้อง return error เพราะข้อมูลลบจาก Local Storage แล้ว
      }
    }
    
    return { success: true };
    
  } catch (error) {
    console.error('Error deleting data:', error);
    return { success: false, error: error.message };
  }
};

/**
 * ค้นหาข้อมูลตาม ID
 */
export const getDataById = (id) => {
  try {
    const dataList = getAllData();
    return dataList.find(item => item.id === id) || null;
  } catch (error) {
    console.error('Error getting data by id:', error);
    return null;
  }
};

/**
 * กรองข้อมูลตามเงื่อนไข
 */
export const filterData = (filters) => {
  try {
    let dataList = getAllData();
    
    // กรองตามคำนำหน้า
    if (filters.title && filters.title !== '') {
      dataList = dataList.filter(item => item.title === filters.title);
    }
    
    // กรองตามเพศ
    if (filters.gender && filters.gender !== '') {
      dataList = dataList.filter(item => item.gender === filters.gender);
    }
    
    // กรองตามหน่วย
    if (filters.unit && filters.unit !== '') {
      dataList = dataList.filter(item => item.unit === filters.unit);
    }
    
    // ค้นหาตามชื่อ
    if (filters.searchText && filters.searchText.trim() !== '') {
      const searchLower = filters.searchText.toLowerCase();
      dataList = dataList.filter(item => {
        const fullName = `${item.firstName} ${item.lastName}`.toLowerCase();
        const phone = item.phone.toLowerCase();
        const address = item.address.toLowerCase();
        
        return fullName.includes(searchLower) || 
               phone.includes(searchLower) || 
               address.includes(searchLower);
      });
    }
    
    return dataList;
  } catch (error) {
    console.error('Error filtering data:', error);
    return [];
  }
};

/**
 * ล้างข้อมูลทั้งหมด
 */
export const clearAllData = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.PERSONAL_DATA);
    return { success: true };
  } catch (error) {
    console.error('Error clearing data:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Export ข้อมูลเป็น JSON
 */
export const exportDataAsJSON = () => {
  try {
    const dataList = getAllData();
    const dataStr = JSON.stringify(dataList, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `personal-data-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    
    return { success: true };
  } catch (error) {
    console.error('Error exporting data:', error);
    return { success: false, error: error.message };
  }
};