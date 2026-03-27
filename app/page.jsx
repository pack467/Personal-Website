'use client';

import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import CertificateSection from './components/CertificateSection';
import CertificateModal from './components/CertificateModal';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import BackToTop from './components/BackToTop';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('');

  const handleOpenModal = (imageSrc) => {
    setModalImage(imageSrc);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalImage('');
  };

  return (
    <>
      <Preloader />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <CertificateSection onOpenModal={handleOpenModal} />
      <CertificateModal isOpen={modalOpen} imageSrc={modalImage} onClose={handleCloseModal} />
      <ExperienceSection />
      <ContactSection />
      <Footer />
      <ThemeToggle />
      <BackToTop />
    </>
  );
}
