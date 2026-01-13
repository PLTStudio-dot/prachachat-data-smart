import React from 'react';
import GoogleSheetSync from '../components/PersonalData/GoogleSheetSync';
import DataList from '../components/PersonalData/DataList';
import './ViewDataPage.css';

const ViewDataPage = () => {
  return (
    <div className="view-data-page">
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">ดูข้อมูลทั้งหมด</h1>
          <p className="page-description">
            ค้นหา กรอง และจัดการข้อมูลส่วนบุคคลที่บันทึกไว้
          </p>
        </div>

        {/* Google Sheets Sync */}
        <GoogleSheetSync />

        {/* Data List */}
        <DataList />
      </div>
    </div>
  );
};

export default ViewDataPage;