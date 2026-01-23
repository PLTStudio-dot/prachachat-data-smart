import React, { useState, useEffect } from 'react';
import CheckDataSearch from '../components/CheckData/CheckDataSearch';
import CheckDataResult from '../components/CheckData/CheckDataResult';
import CheckDataStats from '../components/CheckData/CheckDataStats';
import Button from '../components/Common/Button';
import Modal from '../components/Common/Modal';
import { useCheckData } from '../hooks/useCheckData';
import './CheckDataPage.css';

const CheckDataPage = () => {
  const { data, loading, syncData, searchData, stats } = useCheckData();
  const [searchResult, setSearchResult] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });

  // ดึงสถิติ
  const [dataStats, setDataStats] = useState(null);

  useEffect(() => {
    if (data.length > 0) {
      const statsResult = stats();
      setDataStats(statsResult);
    }
  }, [data, stats]);

  // ฟังก์ชันค้นหา
  const handleSearch = async (text, type) => {
    setSearchText(text);
    const result = await searchData(text, type);
    setSearchResult(result);
  };

  // ฟังก์ชันซิงค์
  const handleSync = async () => {
    setSyncing(true);
    const result = await syncData();
    
    if (result.success) {
      setModalContent({
        title: '✅ ซิงค์สำเร็จ',
        message: result.message || 'ซิงค์ข้อมูลจาก Google Sheet สำเร็จ'
      });
      setShowModal(true);
      
      // รีเฟรชสถิติ
      const statsResult = stats();
      setDataStats(statsResult);
      
      // ล้างผลการค้นหา
      setSearchResult(null);
    } else {
      setModalContent({
        title: '❌ ซิงค์ล้มเหลว',
        message: result.error || 'เกิดข้อผิดพลาดในการซิงค์ข้อมูล'
      });
      setShowModal(true);
    }
    
    setSyncing(false);
  };

  return (
    <div className="check-data-page">
      <div className="page-container">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">🔍 ตรวจสอบข้อมูลผู้มีสิทธิ์</h1>
          <p className="page-description">
            ค้นหาและตรวจสอบข้อมูลผู้มีสิทธิ์เลือกตั้ง
          </p>
        </div>

        {/* Sync Button */}
        <div className="sync-section">
          <Button 
            variant="primary" 
            onClick={handleSync}
            disabled={syncing || loading}
          >
            {syncing ? '🔄 กำลังซิงค์...' : '🔄 ซิงค์ข้อมูลจาก Google Sheet'}
          </Button>
        </div>

        {/* Stats */}
        {dataStats && <CheckDataStats stats={dataStats} loading={loading} />}

        {/* Search */}
        <CheckDataSearch onSearch={handleSearch} loading={loading} />

        {/* Result */}
        {searchResult && (
          <CheckDataResult result={searchResult} searchText={searchText} />
        )}

        {/* Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={modalContent.title}
          showConfirm={false}
        >
          <p>{modalContent.message}</p>
        </Modal>
      </div>
    </div>
  );
};

export default CheckDataPage;