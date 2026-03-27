'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Hide preloader after page loads
    setFadeOut(true);
    const timer = setTimeout(() => {
      setVisible(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader${fadeOut ? ' fade-out' : ''}`} id="preloader">
      <div className="preloader-inner">
        <div className="preloader-circle"></div>
        <div className="preloader-circle"></div>
      </div>
    </div>
  );
}
