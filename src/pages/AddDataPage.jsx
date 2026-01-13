import React from 'react';
import { useNavigate } from 'react-router-dom';
import AddDataForm from '../components/PersonalData/AddDataForm';
import './AddDataPage.css';

const AddDataPage = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    // สามารถเพิ่มการทำงานหลังบันทึกสำเร็จได้ที่นี่
    // เช่น แสดง notification หรือ redirect
  };

  return (
    <div className="add-data-page">
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">➕ เพิ่มข้อมูลส่วนบุคคล</h1>
          <p className="page-description">
            กรอกข้อมูลให้ครบถ้วนเพื่อบันทึกเข้าสู่ระบบ
          </p>
        </div>

        <AddDataForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
};

export default AddDataPage;