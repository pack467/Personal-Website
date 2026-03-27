'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

const certificates = [
  { image: '/images/Certificate/BNSP - Junior Grapich Designer Cerficate.jpg', title: 'Junior Graphic Designer', issuer: 'BNSP' },
  { image: '/images/Certificate/BNSP - Junior Web Developer Certificate.jpg', title: 'Junior Web Developer', issuer: 'BNSP' },
  { image: '/images/Certificate/BNSP - Operator Komputer Madya Certificate.jpg', title: 'Operator Komputer Madya', issuer: 'BNSP' },
  { image: '/images/Certificate/Cisco - Computer Hardware Basics.jpg', title: 'Computer Hardware Basics', issuer: 'Cisco' },
  { image: '/images/Certificate/DQLab - Master Data and Handling Duplicate Data with LinkR Certificate.jpg', title: 'Master Data & Handling Duplicate Data', issuer: 'DQLab' },
  { image: '/images/Certificate/DataCamp - Intermediate Docker Certificate.jpg', title: 'Intermediate Docker', issuer: 'DataCamp' },
  { image: '/images/Certificate/DataCamp - Intermediate Python.jpg', title: 'Intermediate Python', issuer: 'DataCamp' },
  { image: '/images/Certificate/DataCamp Advanced Git Certificate.jpg', title: 'Advanced Git', issuer: 'DataCamp' },
  { image: '/images/Certificate/Digitalent - Fundamental of Data Engineering Certificate.jpg', title: 'Fundamental of Data Engineering', issuer: 'Digitalent' },
  { image: '/images/Certificate/IBM - Web Development Fundamentals.jpg', title: 'Web Development Fundamentals', issuer: 'IBM' },
  { image: '/images/Certificate/Kaggle - Advanced SQL Certificate.jpg', title: 'Advanced SQL', issuer: 'Kaggle' },
  { image: '/images/Certificate/Maju Bareng AI - AI for IT Developer Certificate.jpg', title: 'AI for IT Developer', issuer: 'Maju Bareng AI' },
  { image: '/images/Certificate/Pijar Camp - Laravel Certifcate.jpg', title: 'Laravel', issuer: 'Pijar Camp' },
  { image: '/images/Certificate/Skillvul - Certificate for UI_UX Design Mastery.jpg', title: 'UI/UX Design Mastery', issuer: 'Skillvul' },
  { image: '/images/Certificate/Skillvul - Certificate for UX Research Mastery.jpg', title: 'UX Research Mastery', issuer: 'Skillvul' },
  { image: '/images/Certificate/The Linux Foundation - Introduction to Kubernetes (LFS158) Certificate.jpg', title: 'Introduction to Kubernetes (LFS158)', issuer: 'The Linux Foundation' },
];

export default function CertificateSection({ onOpenModal }) {
  const gridRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const getItemsPerView = useCallback(() => {
    if (typeof window === 'undefined') return 3;
    const width = window.innerWidth;
    if (width <= 576) return 1;
    if (width <= 992) return 2;
    return 3;
  }, []);

  const totalItems = certificates.length;

  const updateView = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const items = Array.from(grid.children);
    if (items.length === 0) return;

    const itemsPerView = getItemsPerView();
    const maxIndex = Math.max(0, totalItems - itemsPerView);
    let idx = currentIndex;
    if (idx > maxIndex) idx = maxIndex;
    if (idx < 0) idx = 0;

    const itemWidth = items[0].getBoundingClientRect().width;
    const computedStyle = window.getComputedStyle(grid);
    const gap = parseFloat(computedStyle.getPropertyValue('gap')) || 0;
    const distance = (itemWidth + gap) * idx;
    grid.style.transform = `translateX(-${distance}px)`;
    grid.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
  }, [currentIndex, getItemsPerView, totalItems]);

  useEffect(() => {
    updateView();
    const handleResize = () => updateView();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateView]);

  const maxIndex = Math.max(0, totalItems - getItemsPerView());

  const handlePrev = () => {
    const step = getItemsPerView();
    setCurrentIndex((prev) => Math.max(0, prev - step));
  };

  const handleNext = () => {
    const step = getItemsPerView();
    setCurrentIndex((prev) => Math.min(maxIndex, prev + step));
  };

  const isFirst = currentIndex === 0;
  const isLast = currentIndex >= maxIndex;

  return (
    <section id="certificates" className="section">
      <div className="container">
        <h2 className="section-title animate-in">Certificates</h2>

        <div className="certificates-container">
          <div className="certificates-grid" id="certificatesGrid" ref={gridRef}>
            {certificates.map((cert, index) => (
              <div className="certificate-item" key={index}>
                <div className="certificate-image-wrapper">
                  <img src={cert.image} alt={cert.title} className="certificate-image" />
                  <div className="certificate-overlay">
                    <button
                      className="certificate-view-btn"
                      data-image={cert.image}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModal(cert.image);
                      }}
                    >
                      <i className="fas fa-expand"></i>
                    </button>
                  </div>
                </div>
                <div className="certificate-content">
                  <h3 className="certificate-title">{cert.title}</h3>
                  <p className="certificate-issuer">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-navigation">
            <button
              className="carousel-btn carousel-prev"
              id="certificatesPrev"
              onClick={handlePrev}
              disabled={isFirst}
              style={{ opacity: isFirst ? 0.5 : 1, cursor: isFirst ? 'not-allowed' : 'pointer' }}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              className="carousel-btn carousel-next"
              id="certificatesNext"
              onClick={handleNext}
              disabled={isLast}
              style={{ opacity: isLast ? 0.5 : 1, cursor: isLast ? 'not-allowed' : 'pointer' }}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
