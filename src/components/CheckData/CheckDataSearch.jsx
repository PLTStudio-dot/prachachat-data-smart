import React, { useState } from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import './CheckDataSearch.css';

const CheckDataSearch = ({ onSearch, loading }) => {
  const [searchText, setSearchText] = useState('');
  const [searchType, setSearchType] = useState('name'); // 'name' หรือ 'idCard'

  const handleSearch = () => {
    if (searchText.trim() === '') {
      alert('กรุณากรอกข้อมูลที่ต้องการค้นหา');
      return;
    }
    
    if (onSearch) {
      onSearch(searchText, searchType);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleReset = () => {
    setSearchText('');
    setSearchType('name');
  };

  return (
    <div className="check-data-search">
      <div className="search-header">
        <h3>🔍 ค้นหาข้อมูลผู้มีสิทธิ์</h3>
      </div>

      <div className="search-body">
        {/* ประเภทการค้นหา */}
        <div className="search-type">
          <label className="search-type-label">ค้นหาด้วย:</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="searchType"
                value="name"
                checked={searchType === 'name'}
                onChange={(e) => setSearchType(e.target.value)}
              />
              <span>ชื่อ-นามสกุล</span>
            </label>
            
            <label className="radio-label">
              <input
                type="radio"
                name="searchType"
                value="idCard"
                checked={searchType === 'idCard'}
                onChange={(e) => setSearchType(e.target.value)}
              />
              <span>เลขบัตรประชาชน</span>
            </label>
          </div>
        </div>

        {/* ช่องค้นหา */}
        <div className="search-input-group">
          <Input
            type="text"
            name="searchText"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              searchType === 'name' 
                ? 'กรอกชื่อหรือนามสกุล...' 
                : 'กรอกเลขบัตรประชาชน 13 หลัก...'
            }
            disabled={loading}
          />
        </div>

        {/* ปุ่ม */}
        <div className="search-actions">
          <Button 
            variant="primary" 
            onClick={handleSearch}
            disabled={loading || searchText.trim() === ''}
            fullWidth
          >
            {loading ? '🔄 กำลังค้นหา...' : '🔍 ค้นหา'}
          </Button>
          
          <Button 
            variant="secondary" 
            onClick={handleReset}
            disabled={loading}
            fullWidth
          >
            🔄 รีเซ็ต
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CheckDataSearch;