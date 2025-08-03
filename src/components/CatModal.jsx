import React from 'react';
import './CatModal.css';

const CatModal = ({ cat, onClose }) => {
  if (!cat) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={cat.url} alt="Cat" className="modal-image" />
      </div>
    </div>
  );
};

export default CatModal;
