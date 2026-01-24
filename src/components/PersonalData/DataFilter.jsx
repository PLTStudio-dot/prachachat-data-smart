import React, { useState } from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import { TITLE_OPTIONS, GENDER_OPTIONS, UNIT_OPTIONS } from '../../utils/constants';
import './DataFilter.css';

const DataFilter = ({ onFilter, onReset }) => {
  const [filters, setFilters] = useState({
    title: '',
    gender: '',
    unit: '',
    searchText: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilter = () => {
    if (onFilter) {
      onFilter(filters);
    }
  };

  const handleReset = () => {
    setFilters({
      title: '',
      gender: '',
      unit: '',
      searchText: ''
    });
    
    if (onReset) {
      onReset();
    }
  };

  return (
    <div className="data-filter">
      <div className="filter-header">
        <h3>🔍 กรองข้อมูล</h3>
      </div>

      <div className="filter-grid">
        {/* คำนำหน้า */}
        <div className="filter-group">
          <label htmlFor="filter-title" className="filter-label">
            คำนำหน้า
          </label>
          <select
            id="filter-title"
            name="title"
            value={filters.title}
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">ทั้งหมด</option>
            {TITLE_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* เพศ */}
        <div className="filter-group">
          <label htmlFor="filter-gender" className="filter-label">
            เพศ
          </label>
          <select
            id="filter-gender"
            name="gender"
            value={filters.gender}
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">ทั้งหมด</option>
            {GENDER_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* หน่วย */}
        <div className="filter-group">
          <label htmlFor="filter-unit" className="filter-label">
            หน่วย
          </label>
          <select
            id="filter-unit"
            name="unit"
            value={filters.unit}
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">ทั้งหมด</option>
            {UNIT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* ค้นหา */}
        <div className="filter-group full-width">
          <Input
            label="ค้นหา (ชื่อ, เบอร์โทร, ที่อยู่)"
            type="text"
            name="searchText"
            value={filters.searchText}
            onChange={handleChange}
            placeholder="กรอกคำค้นหา..."
          />
        </div>
      </div>

      <div className="filter-actions">
        <Button variant="primary" onClick={handleFilter}>
          🔍 ค้นหา
        </Button>
        <Button variant="secondary" onClick={handleReset}>
          🔄 รีเซ็ต
        </Button>
      </div>
    </div>
  );
};

export default DataFilter;