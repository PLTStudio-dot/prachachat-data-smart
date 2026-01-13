import { useEffect, useState } from 'react';
import { syncFromGoogleSheet, isGoogleSheetConfigured } from '../../services/googleSheetService';
import { usePersonalData } from '../../hooks/usePersonalData';

/**
 * AutoSync Component
 * ซิงค์ข้อมูลจาก Google Sheet อัตโนมัติเมื่อเปิดระบบ
 */
const AutoSync = () => {
  const { refreshData } = usePersonalData();
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    const performAutoSync = async () => {
      // ตรวจสอบว่าตั้งค่า Google Sheet หรือยัง
      if (!isGoogleSheetConfigured()) {
        console.log('Google Sheet not configured. Skipping auto-sync.');
        return;
      }

      // ตรวจสอบว่าเคยซิงค์แล้วหรือยัง (ในเซสชั่นนี้)
      if (synced) {
        return;
      }

      setSyncing(true);

      try {
        console.log('Auto-syncing with Google Sheet...');
        const result = await syncFromGoogleSheet();

        if (result.success) {
          console.log('Auto-sync successful:', result.message);
          // รีเฟรชข้อมูลในแอพ
          await refreshData();
          setSynced(true);
        } else {
          console.warn('Auto-sync failed:', result.error);
        }
      } catch (error) {
        console.error('Auto-sync error:', error);
      } finally {
        setSyncing(false);
      }
    };

    // รอ 1 วินาทีก่อนซิงค์ (ให้แอพโหลดเสร็จก่อน)
    const timer = setTimeout(performAutoSync, 1000);

    return () => clearTimeout(timer);
  }, [refreshData, synced]);

  // Component นี้ไม่แสดงอะไรใน UI
  // แสดงเฉพาะใน Console เท่านั้น
  if (syncing) {
    console.log('🔄 Syncing with Google Sheet...');
  }

  return null;
};

export default AutoSync;