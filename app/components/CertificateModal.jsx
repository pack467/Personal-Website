'use client';

import { useEffect, useCallback } from 'react';

export default function CertificateModal({ isOpen, imageSrc, onClose }) {
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="modal"
      id="certificateModal"
      style={{ display: 'flex', opacity: 1 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <span className="modal-close" id="modalClose" onClick={handleClose}>
        <i className="fas fa-times"></i>
      </span>
      <div className="modal-content">
        <img className="modal-image" id="modalImage" src={imageSrc} alt="Certificate" />
      </div>
    </div>
  );
}
