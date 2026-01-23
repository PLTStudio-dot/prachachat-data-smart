import React from 'react';
import './CheckDataResult.css';

const CheckDataResult = ({ result, searchText }) => {
  // ถ้ายังไม่มีการค้นหา
  if (!result) {
    return null;
  }

  // ถ้าไม่พบข้อมูล
  if (!result.found || result.count === 0) {
    return (
      <div className="check-data-result">
        <div className="result-not-found">
          <div className="not-found-icon">❌</div>
          <h3>ไม่พบข้อมูล</h3>
          <p>ไม่พบ "{searchText}" ในฐานข้อมูล</p>
          <div className="not-found-tips">
            <p>💡 คำแนะนำ:</p>
            <ul>
              <li>ตรวจสอบการสะกดชื่อให้ถูกต้อง</li>
              <li>ลองค้นหาด้วยชื่อหรือนามสกุลเพียงส่วนเดียว</li>
              <li>ตรวจสอบว่ามีช่องว่างหรือตัวพิมพ์พิเศษหรือไม่</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // ถ้าพบหลายคน
  if (result.count > 1) {
    return (
      <div className="check-data-result">
        <div className="result-multiple">
          <div className="multiple-header">
            <div className="multiple-icon">⚠️</div>
            <h3>พบข้อมูล {result.count} รายการ</h3>
            <p>กรุณาเลือกข้อมูลที่ต้องการ</p>
          </div>
          
          <div className="multiple-list">
            {result.data.map((person, index) => (
              <div key={index} className="person-card-mini">
                <div className="person-number">{index + 1}</div>
                <div className="person-info-mini">
                  <div className="person-unit-badge">{person.unit}</div>
                  <div className="person-name-mini">{person.name}</div>
                  <div className="person-details-mini">
                    <span>เพศ: {person.gender === 'ช' ? 'ชาย' : person.gender === 'ญ' ? 'หญิง' : person.gender}</span>
                    {person.houseNo && <span>• เลขหมายประจำบ้าน: {person.houseNo}</span>}
                    <span>• ลำดับที่: {person.order}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ถ้าพบ 1 คน
  const person = result.data[0];
  
  return (
    <div className="check-data-result">
      <div className="result-found">
        <div className="found-header">
          <div className="found-icon">✅</div>
          <h3>พบข้อมูล</h3>
        </div>

        <div className="person-card">
          {/* หน่วยที่ - เน้นแสดงเป็นหลัก */}
          <div className="person-unit-main">
            <div className="unit-icon">🏠</div>
            <div className="unit-text">
              <span className="unit-label">หน่วยที่</span>
              <span className="unit-value">{person.unit}</span>
            </div>
            <div className="unit-badge-main">หน่วยหลัก</div>
          </div>

          {/* รายละเอียด */}
          <div className="person-details-section">
            <h4>👤 ข้อมูลส่วนบุคคล</h4>
            
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">ชื่อ - สกุล:</span>
                <span className="detail-value">{person.name}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">เพศ:</span>
                <span className="detail-value">
                  {person.gender === 'ช' ? 'ช (ชาย)' : person.gender === 'ญ' ? 'ญ (หญิง)' : person.gender}
                </span>
              </div>

              {person.houseNo && (
                <div className="detail-item">
                  <span className="detail-label">เลขหมายประจำบ้าน:</span>
                  <span className="detail-value">{person.houseNo}</span>
                </div>
              )}

              {person.idCard && (
                <div className="detail-item">
                  <span className="detail-label">เลขประจำตัวประชาชน:</span>
                  <span className="detail-value">{person.idCard}</span>
                </div>
              )}

              <div className="detail-item">
                <span className="detail-label">ลำดับที่:</span>
                <span className="detail-value">{person.order}</span>
              </div>
            </div>
          </div>

          {/* ปุ่มดำเนินการ */}
          <div className="person-actions">
            <button 
              className="action-btn print-btn"
              onClick={() => window.print()}
            >
              🖨️ พิมพ์ข้อมูล
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckDataResult;