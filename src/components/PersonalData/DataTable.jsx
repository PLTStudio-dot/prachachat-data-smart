import React, { useState } from 'react';
import Button from '../Common/Button';
import Modal from '../Common/Modal';
import EditDataModal from './EditDataModal';
import { usePersonalData } from '../../hooks/usePersonalData';
import './DataTable.css';

const DataTable = ({ data = [] }) => {
  const { deleteData } = usePersonalData();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedData, setSelectedData] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleEditClick = (item) => {
    setSelectedData(item);
    setShowEditModal(true);
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedId) return;

    setDeleteLoading(true);
    const result = await deleteData(selectedId);
    
    if (result.success) {
      setShowDeleteModal(false);
      setSelectedId(null);
    } else {
      alert(result.error || 'ไม่สามารถลบข้อมูลได้');
    }
    
    setDeleteLoading(false);
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedId(null);
  };

  const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedData(null);
  };

  if (data.length === 0) {
    return (
      <div className="data-table-empty">
        <p>🔭 ไม่มีข้อมูล</p>
      </div>
    );
  }

  return (
    <>
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ลำดับ</th>
              <th>คำนำหน้า</th>
              <th>ชื่อ-นามสกุล</th>
              <th>เบอร์โทรศัพท์</th>
              <th>เพศ</th>
              <th>หน่วย</th>
              <th>ที่อยู่</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.firstName} {item.lastName}</td>
                <td>{item.phone}</td>
                <td>{item.gender}</td>
                <td>{item.unit || '-'}</td>
                <td className="address-cell">{item.address}</td>
                <td>
                  <div className="action-buttons">
                    <Button
                      variant="primary"
                      size="small"
                      onClick={() => handleEditClick(item)}
                    >
                      ✏️ แก้ไข
                    </Button>
                    <Button
                      variant="danger"
                      size="small"
                      onClick={() => handleDeleteClick(item.id)}
                    >
                      🗑️ ลบ
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      <EditDataModal
        isOpen={showEditModal}
        onClose={handleCloseEdit}
        data={selectedData}
        allData={data}
      />

      {/* Delete Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={handleCancelDelete}
        title="⚠️ ยืนยันการลบ"
        showConfirm={true}
        confirmText={deleteLoading ? 'กำลังลบ...' : 'ยืนยัน'}
        cancelText="ยกเลิก"
        onConfirm={handleConfirmDelete}
      >
        <p>คุณต้องการลบข้อมูลนี้ใช่หรือไม่?</p>
        <p style={{ color: '#ef4444', marginTop: '8px' }}>
          การกระทำนี้ไม่สามารถย้อนกลับได้
        </p>
      </Modal>
    </>
  );
};

export default DataTable;