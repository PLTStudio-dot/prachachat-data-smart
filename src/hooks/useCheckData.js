import { useState, useEffect, useCallback } from 'react';
import { 
  getAllCheckData,
  syncCheckData,
  searchCheckData as searchCheckDataService,
  getUnitStats
} from '../services/checkDataService';

/**
 * Custom Hook สำหรับจัดการข้อมูลตรวจสอบ (Data02)
 */
export const useCheckData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // โหลดข้อมูลทั้งหมด
  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const allData = getAllCheckData();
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

  // ซิงค์ข้อมูล
  const syncData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await syncCheckData();
      
      if (result.success) {
        setData(result.data);
        setError(null);
        return { success: true, message: result.message };
      } else {
        setError(result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      const errorMsg = 'เกิดข้อผิดพลาดในการซิงค์ข้อมูล';
      setError(errorMsg);
      console.error(err);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  // ค้นหาข้อมูล
  const searchData = useCallback(async (searchText, searchType = 'name') => {
    try {
      setLoading(true);
      const result = await searchCheckDataService(searchText, searchType);
      
      if (result.success) {
        return {
          success: true,
          found: result.found,
          count: result.count,
          data: result.data,
          message: result.message
        };
      } else {
        return {
          success: false,
          error: result.error
        };
      }
    } catch (err) {
      console.error(err);
      return {
        success: false,
        error: 'เกิดข้อผิดพลาดในการค้นหา'
      };
    } finally {
      setLoading(false);
    }
  }, []);

  // ดึงสถิติแต่ละหน่วย
  const stats = useCallback(() => {
    return getUnitStats();
  }, []);

  // รีเฟรชข้อมูล
  const refreshData = useCallback(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    loading,
    error,
    syncData,
    searchData,
    stats,
    refreshData
  };
};