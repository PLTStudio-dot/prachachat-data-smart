import React, { useState } from 'react';
import Button from '../Common/Button';
import Modal from '../Common/Modal';
import { 
  isGoogleSheetConfigured, 
  syncFromGoogleSheet, 
  testConnection,
  getSheetHeaderTemplate 
} from '../../services/googleSheetService';
import { usePersonalData } from '../../hooks/usePersonalData';
import './GoogleSheetSync.css';

const GoogleSheetSync = () => {
  const { refreshData } = usePersonalData();
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '', type: 'info' });
  const [showSetupModal, setShowSetupModal] = useState(false);

  const isConfigured = isGoogleSheetConfigured();

  // ทดสอบการเชื่อมต่อ
  const handleTestConnection = async () => {
    setLoading(true);
    const result = await testConnection();
    
    setModalContent({
      title: result.success ? '✅ สำเร็จ' : '❌ ล้มเหลว',
      message: result.success ? result.message : result.error,
      type: result.success ? 'success' : 'error'
    });
    setShowModal(true);
    setLoading(false);
  };

  // ซิงค์ข้อมูล
  const handleSync = async () => {
    setLoading(true);
    const result = await syncFromGoogleSheet();
    
    if (result.success) {
      // รีเฟรชข้อมูลในหน้า
      await refreshData();
      
      setModalContent({
        title: '✅ ซิงค์สำเร็จ',
        message: result.message,
        type: 'success'
      });
    } else {
      setModalContent({
        title: '❌ ซิงค์ล้มเหลว',
        message: result.error,
        type: 'error'
      });
    }
    
    setShowModal(true);
    setLoading(false);
  };

  // แสดงคู่มือการตั้งค่า
  const handleShowSetup = () => {
    setShowSetupModal(true);
  };

  // คัดลอก Header Template
  const handleCopyHeader = () => {
    const headers = getSheetHeaderTemplate();
    const headerText = headers.join('\t'); // Tab-separated for Excel/Sheets
    
    navigator.clipboard.writeText(headerText).then(() => {
      alert('คัดลอก Header แล้ว! ไปวางในแถวแรกของ Google Sheet');
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };

  return (
    <>
      <div className="google-sheet-sync">
        <div className="sync-header">
          <h3>☁️ Google Sheets Sync</h3>
          {isConfigured ? (
            <span className="status-badge status-connected">🟢 เชื่อมต่อแล้ว</span>
          ) : (
            <span className="status-badge status-not-connected">🔴 ยังไม่ได้ตั้งค่า</span>
          )}
        </div>

        <div className="sync-description">
          <p>ซิงค์ข้อมูลระหว่าง Local Storage และ Google Sheets</p>
        </div>

        <div className="sync-actions">
          {isConfigured ? (
            <>
              <Button 
                variant="primary" 
                onClick={handleSync}
                disabled={loading}
                fullWidth
              >
                {loading ? '🔄 กำลังซิงค์...' : '🔄 ซิงค์ข้อมูล'}
              </Button>
              <Button 
                variant="secondary" 
                onClick={handleTestConnection}
                disabled={loading}
                fullWidth
              >
                🔍 ทดสอบการเชื่อมต่อ
              </Button>
            </>
          ) : (
            <Button 
              variant="primary" 
              onClick={handleShowSetup}
              fullWidth
            >
              ⚙️ วิธีการตั้งค่า
            </Button>
          )}
        </div>

        {isConfigured && (
          <div className="sync-info">
            <p className="info-text">
              ℹ️ ข้อมูลจะถูกดึงจาก Google Sheet และบันทึกลง Local Storage
            </p>
          </div>
        )}
      </div>

      {/* Result Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalContent.title}
        showConfirm={false}
      >
        <p style={{ whiteSpace: 'pre-line' }}>{modalContent.message}</p>
      </Modal>

      {/* Setup Guide Modal */}
      <Modal
        isOpen={showSetupModal}
        onClose={() => setShowSetupModal(false)}
        title="⚙️ คู่มือการตั้งค่า Google Sheets API"
        showConfirm={false}
      >
        <div className="setup-guide">
          <h4>📋 ขั้นตอนการตั้งค่า:</h4>
          
          <div className="setup-step">
            <h5>1. สร้าง Google Cloud Project</h5>
            <p>• ไปที่ <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">Google Cloud Console</a></p>
            <p>• คลิก "New Project" และตั้งชื่อโปรเจค</p>
          </div>

          <div className="setup-step">
            <h5>2. เปิดใช้งาน Google Sheets API</h5>
            <p>• ไปที่ "APIs & Services" → "Library"</p>
            <p>• ค้นหา "Google Sheets API"</p>
            <p>• คลิก "Enable"</p>
          </div>

          <div className="setup-step">
            <h5>3. สร้าง API Key</h5>
            <p>• ไปที่ "APIs & Services" → "Credentials"</p>
            <p>• คลิก "Create Credentials" → "API Key"</p>
            <p>• คัดลอก API Key ที่ได้</p>
          </div>

          <div className="setup-step">
            <h5>4. เตรียม Google Sheet</h5>
            <p>• สร้าง Google Sheet ใหม่</p>
            <p>• คัดลอก Sheet ID จาก URL</p>
            <p>• ตั้งค่าการแชร์เป็น "Anyone with the link can view"</p>
            <p>• วาง Header ในแถวแรก:</p>
            <Button 
              variant="secondary" 
              size="small"
              onClick={handleCopyHeader}
              style={{ marginTop: '8px' }}
            >
              📋 คัดลอก Header Template
            </Button>
          </div>

          <div className="setup-step">
            <h5>5. ตั้งค่าในไฟล์ .env</h5>
            <div className="code-block">
              <pre>{`VITE_GOOGLE_SHEET_API_KEY=your_api_key_here
VITE_GOOGLE_SHEET_ID=your_sheet_id_here
VITE_SHEET_NAME=Sheet1`}</pre>
            </div>
          </div>

          <div className="setup-step">
            <h5>6. Restart Development Server</h5>
            <p>• หยุด server (Ctrl+C)</p>
            <p>• รัน <code>npm run dev</code> ใหม่</p>
          </div>

          <div className="setup-note">
            <p><strong>⚠️ หมายเหตุ:</strong></p>
            <p>• API Key แบบธรรมดาใช้ได้เฉพาะการอ่านข้อมูล (Read-only)</p>
            <p>• หากต้องการเขียนข้อมูล ต้องใช้ OAuth 2.0</p>
            <p>• ข้อมูลจะถูกซิงค์จาก Google Sheet มาเก็บใน Local Storage</p>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default GoogleSheetSync;