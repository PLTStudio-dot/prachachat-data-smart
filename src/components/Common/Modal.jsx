import React from 'react';
import Button from './Button';
import './Modal.css';

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  showConfirm = true,
  confirmText = 'ตรวจสอบ',
  cancelText = 'ปิด',
  onConfirm
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div className="modal-body">
          {children}
        </div>
        
        <div className="modal-footer">
          {showConfirm && onConfirm && (
            <Button 
              variant="primary" 
              onClick={onConfirm}
            >
              {confirmText}
            </Button>
          )}
          <Button 
            variant="secondary" 
            onClick={onClose}
          >
            {cancelText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;