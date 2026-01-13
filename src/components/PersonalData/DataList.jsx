import React from 'react';
import { usePersonalData } from '../../hooks/usePersonalData';
import DataFilter from './DataFilter';
import DataTable from './DataTable';
import './DataList.css';

const DataList = () => {
  const { data, loading, searchData, resetFilter } = usePersonalData();

  const handleFilter = (filters) => {
    searchData(filters);
  };

  const handleReset = () => {
    resetFilter();
  };

  if (loading) {
    return (
      <div className="data-list-loading">
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  return (
    <div className="data-list">
      <DataFilter onFilter={handleFilter} onReset={handleReset} />
      
      <div className="data-summary">
        <p>📊 พบข้อมูลทั้งหมด: <strong>{data.length}</strong> รายการ</p>
      </div>

      <DataTable data={data} />
    </div>
  );
};

export default DataList;