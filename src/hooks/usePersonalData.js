import { useState, useEffect, useCallback } from 'react';
import { 
  getAllData, 
  addPersonalData, 
  updatePersonalData, 
  deletePersonalData,
  filterData 
} from '../services/dataService';

/**
 * Custom Hook สำหรับจัดการข้อมูลส่วนบุคคล
 */
export const usePersonalData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // โหลดข้อมูลทั้งหมด
  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const allData = getAllData();
      setData(allData);
      setError(null);
    } catch (err) {
      setError('ไม่สามารถโหลดข้อมูลได้');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // โหลดข้อมูลเมื่อ component mount
  useEffect(() => {
    loadData();
  }, [loadData]);

  // เพิ่มข้อมูลใหม่
  const addData = useCallback(async (newData) => {
    try {
      const result = await addPersonalData(newData);
      if (result.success) {
        loadData(); // รีโหลดข้อมูล
        return { success: true, data: result.data };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: 'เกิดข้อผิดพลาดในการเพิ่มข้อมูล' };
    }
  }, [loadData]);

  // อัพเดทข้อมูล
  const updateData = useCallback(async (id, updatedData) => {
    try {
      const result = await updatePersonalData(id, updatedData);
      if (result.success) {
        loadData(); // รีโหลดข้อมูล
        return { success: true, data: result.data };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: 'เกิดข้อผิดพลาดในการอัพเดทข้อมูล' };
    }
  }, [loadData]);

  // ลบข้อมูล
  const deleteData = useCallback(async (id) => {
    try {
      const result = await deletePersonalData(id);
      if (result.success) {
        loadData(); // รีโหลดข้อมูล
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: 'เกิดข้อผิดพลาดในการลบข้อมูล' };
    }
  }, [loadData]);

  // กรองข้อมูล
  const searchData = useCallback((filters) => {
    try {
      const filteredData = filterData(filters);
      setData(filteredData);
      return { success: true, data: filteredData };
    } catch (err) {
      console.error(err);
      return { success: false, error: 'เกิดข้อผิดพลาดในการค้นหา' };
    }
  }, []);

  // รีเซ็ตการกรอง (แสดงข้อมูลทั้งหมด)
  const resetFilter = useCallback(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    loading,
    error,
    addData,
    updateData,
    deleteData,
    searchData,
    resetFilter,
    refreshData: loadData
  };
};