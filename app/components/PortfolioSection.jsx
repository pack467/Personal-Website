'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

const projects = [
  {
    image: '/images/Project/SIMAPIL.jpg',
    alt: 'SIMAPIL',
    badgeIcon: 'fas fa-brain',
    badgeText: 'AI System',
    title: 'SIMAPIL — Elective Course Recommendation System',
    date: '2025',
    desc: (
      <>
        An information system website that recommends the most suitable elective courses for students using{' '}
        <span className="highlight">Tsukamoto Fuzzy Logic</span> algorithm for intelligent decision making.
      </>
    ),
    tech: [
      { icon: 'fab fa-php', name: 'PHP' },
      { icon: 'fas fa-database', name: 'MySQL' },
      { icon: 'fa-solid fa-fire', name: 'CodeIgniter' },
    ],
    link: 'https://github.com/pack467/SI-MAPIL',
  },
  {
    image: '/images/Project/AniMEStream.png',
    alt: 'AniMEStream',
    badgeIcon: 'fas fa-tv',
    badgeText: 'Web App',
    title: 'AniMEStream — Anime Recommendation Platform',
    date: '2025',
    desc: (
      <>
        An anime streaming website that recommends the most suitable anime to users using the{' '}
        <span className="highlight">Collaborative Filtering SVD</span> algorithm for personalized recommendations.
      </>
    ),
    tech: [
      { icon: 'fab fa-python', name: 'Python' },
      { icon: 'fas fa-database', name: 'MySQL' },
    ],
    link: 'https://github.com/pack467/AnimeStream',
  },
  {
    image: '/images/Project/CinemaMax.jpg',
    alt: 'CinemaMax',
    badgeIcon: 'fas fa-film',
    badgeText: 'Web App',
    title: 'CinemaMax — Movie Recommendation Website',
    date: '2025',
    desc: (
      <>
        A movie website that recommends the most suitable movies to users using the{' '}
        <span className="highlight">KNN + Jaccard Similarity</span> algorithm for accurate content-based filtering.
      </>
    ),
    tech: [
      { icon: 'fab fa-python', name: 'Python' },
      { icon: 'fas fa-database', name: 'MySQL' },
    ],
    link: 'https://github.com/pack467/CinemaMax',
  },
  {
    image: '/images/Project/3D Model Character UINSU.png',
    alt: 'VroidHub 3D Character',
    badgeIcon: 'fas fa-cube',
    badgeText: '3D Modeling',
    title: 'VroidHub — 3D Model Character UINSU',
    date: '2023',
    desc: (
      <>
        3D character for UINSU virtual avatar created with{' '}
        <span className="highlight">Vroid Studio</span> and optimized for use with Blender and Substance Painter
        platforms.
      </>
    ),
    tech: [
      { icon: 'fas fa-cube', name: 'Blender' },
      { icon: 'fas fa-paint-brush', name: 'Substance' },
      { icon: 'fas fa-gamepad', name: 'Unity' },
    ],
    link: 'https://hub.vroid.com/en/characters/7222598184774793817/models/1325489676874177326',
  },
];

export default function PortfolioSection() {
  const gridRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const getItemsPerView = useCallback(() => {
    if (typeof window === 'undefined') return 3;
    const width = window.innerWidth;
    if (width <= 576) return 1;
    if (width <= 992) return 2;
    return 3;
  }, []);

  const totalItems = projects.length;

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
    <section id="portfolio" className="section">
      <div className="container">
        <h2 className="section-title animate-in">Portfolio</h2>

        <div className="portfolio-container">
          <div className="portfolio-grid" id="portfolioGrid" ref={gridRef}>
            {projects.map((project, index) => (
              <article className="portfolio-card" key={index}>
                <div className="card-media">
                  <img src={project.image} alt={project.alt} className="card-image" />
                  <div className="card-badge">
                    <i className={project.badgeIcon}></i> {project.badgeText}
                  </div>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3 className="card-title">{project.title}</h3>
                    <div className="card-meta">
                      <span className="card-date">{project.date}</span>
                    </div>
                  </div>

                  <p className="card-desc">{project.desc}</p>

                  <div className="card-footer">
                    <div className="tech-stack">
                      {project.tech.map((t, i) => (
                        <div className="tech-item" key={i}>
                          <i className={t.icon}></i>
                          {t.name}
                        </div>
                      ))}
                    </div>

                    <div className="button-group">
                      <a href={project.link} className="project-button" target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-rocket"></i>
                        View Project
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="carousel-navigation">
            <button
              className="carousel-btn carousel-prev"
              id="portfolioPrev"
              onClick={handlePrev}
              disabled={isFirst}
              style={{ opacity: isFirst ? 0.5 : 1, cursor: isFirst ? 'not-allowed' : 'pointer' }}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              className="carousel-btn carousel-next"
              id="portfolioNext"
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
