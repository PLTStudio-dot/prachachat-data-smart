import React, { useState, useEffect } from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import Modal from '../Common/Modal';
import { TITLE_OPTIONS, GENDER_OPTIONS, UNIT_OPTIONS, MESSAGES } from '../../utils/constants';
import { validatePersonalData, sanitizeData } from '../../utils/validation';
import { checkDuplicateForEdit, createDuplicateMessage } from '../../utils/duplicateCheck';
import { usePersonalData } from '../../hooks/usePersonalData';
import './EditDataModal.css';

const EditDataModal = ({ isOpen, onClose, data, allData }) => {
  const { updateData } = usePersonalData();
  
  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    address: '',
    unit: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  // โหลดข้อมูลเดิมเมื่อเปิด Modal
  useEffect(() => {
    if (data) {
      setFormData({
        title: data.title || '',
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        phone: data.phone || '',
        gender: data.gender || '',
        address: data.address || '',
        unit: data.unit || ''
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // ลบ error เมื่อผู้ใช้แก้ไข
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // ตรวจสอบความถูกต้อง
    const validation = validatePersonalData(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // ตรวจสอบชื่อซ้ำ (ไม่นับตัวเอง)
    const duplicateCheck = checkDuplicateForEdit(allData, formData, data.id);
    if (duplicateCheck.isDuplicate) {
      setWarningMessage(createDuplicateMessage(duplicateCheck.existingData));
      setShowWarningModal(true);
      return;
    }

    // ทำความสะอาดข้อมูล
    const cleanData = sanitizeData(formData);

    setLoading(true);

    // อัพเดทข้อมูล
    const result = await updateData(data.id, cleanData);

    if (result.success) {
      // แสดง success message
      alert(MESSAGES.UPDATE_SUCCESS);
      onClose();
    } else {
      alert(result.error || 'ไม่สามารถแก้ไขข้อมูลได้');
    }

    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="✏️ แก้ไขข้อมูลส่วนบุคคล"
        showConfirm={false}
      >
        <div className="edit-data-form">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* คำนำหน้า */}
              <div className="form-group">
                <label htmlFor="edit-title" className="form-label">
                  คำนำหน้า <span className="required">*</span>
                </label>
                <select
                  id="edit-title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`form-select ${errors.title ? 'error' : ''}`}
                >
                  <option value="">เลือกคำนำหน้า</option>
                  {TITLE_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.title && <span className="error-text">{errors.title}</span>}
              </div>

              {/* ชื่อ */}
              <Input
                label="ชื่อ"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="กรอกชื่อ"
                required
                error={errors.firstName}
              />

              {/* นามสกุล */}
              <Input
                label="นามสกุล"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="กรอกนามสกุล"
                required
                error={errors.lastName}
              />

              {/* เบอร์โทรศัพท์ */}
              <Input
                label="เบอร์โทรศัพท์"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="0812345678"
                required
                error={errors.phone}
              />

              {/* เพศ */}
              <div className="form-group">
                <label htmlFor="edit-gender" className="form-label">
                  เพศ <span className="required">*</span>
                </label>
                <select
                  id="edit-gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={`form-select ${errors.gender ? 'error' : ''}`}
                >
                  <option value="">เลือกเพศ</option>
                  {GENDER_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.gender && <span className="error-text">{errors.gender}</span>}
              </div>

              {/* หน่วย */}
              <div className="form-group">
                <label htmlFor="edit-unit" className="form-label">
                  หน่วย <span className="required">*</span>
                </label>
                <select
                  id="edit-unit"
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className={`form-select ${errors.unit ? 'error' : ''}`}
                >
                  <option value="">เลือกหน่วย</option>
                  {UNIT_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.unit && <span className="error-text">{errors.unit}</span>}
              </div>

              {/* ที่อยู่ */}
              <div className="form-group full-width">
                <Input
                  label="ที่อยู่"
                  type="textarea"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="กรอกที่อยู่"
                  required
                  rows={3}
                  error={errors.address}
                />
              </div>
            </div>

            <div className="form-actions">
              <Button 
                type="submit" 
                variant="success" 
                disabled={loading}
              >
                {loading ? 'กำลังบันทึก...' : '💾 บันทึกการแก้ไข'}
              </Button>
              <Button 
                type="button" 
                variant="secondary" 
                onClick={onClose}
                disabled={loading}
              >
                ❌ ยกเลิก
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Warning Modal สำหรับชื่อซ้ำ */}
      <Modal
        isOpen={showWarningModal}
        onClose={() => setShowWarningModal(false)}
        title="⚠️ พบชื่อซ้ำ"
        showConfirm={false}
      >
        <p style={{ whiteSpace: 'pre-line' }}>{warningMessage}</p>
      </Modal>
    </>
  );
};

export default EditDataModal;