'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const typingRef = useRef(null);
  const [typingText, setTypingText] = useState('');

  useEffect(() => {
    const strings = ['Hi, Welcome!', 'Let Me Introduce Myself'];
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer;

    const typingDelay = 100;
    const eraseDelay = 50;
    const newStringDelay = 1000;

    function type() {
      const currentString = strings[stringIndex];
      let delay;

      if (isDeleting) {
        charIndex--;
        delay = eraseDelay;
      } else {
        charIndex++;
        delay = typingDelay;
      }

      setTypingText(currentString.substring(0, charIndex));

      if (!isDeleting && charIndex === currentString.length) {
        isDeleting = true;
        delay = newStringDelay;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        delay = 500;
      }

      timer = setTimeout(type, delay);
    }

    type();

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="typing-container">
            <h3 className="typing-text">{typingText}</h3>
            <h1 className="hero-title">Mhd. Galih Khairi</h1>
          </div>
          <h2 className="hero-subtitle">Software Engineer &amp; Multimedia Designer</h2>
          <p className="hero-text">
            I am a technology professional with 1+ years of experience in web development
            and graphic design. Specializing in building modern and scalable web applications with a focus on performance
            and optimal user experience.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-comment-dots"></i> Contact Me
            </a>
            <a
              href="https://drive.google.com/file/d/1K9ctQu4DKCDRjT91lHNVsUuJrIi0wUwh/view?usp=sharing"
              className="btn btn-secondary download-cv"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fas fa-download"></i> Download CV
            </a>
          </div>
          <div className="hero-social"></div>
        </div>
        <div className="hero-image">
          <div className="image-wrapper">
            <img src="/images/Photo Profile.jpg" alt="MHD. GALIH KHAIRI" className="profile-img" />
            <div className="image-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
