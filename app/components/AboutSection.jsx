'use client';

import { useEffect, useRef, useCallback } from 'react';

const skills = [
  { name: 'Software & Hardware Troubleshooting:', progress: '99%' },
  { name: 'Web Development:', progress: '95%' },
  { name: 'Graphic Design:', progress: '90%' },
  { name: 'Video Editing:', progress: '85%' },
  { name: 'Networking:', progress: '80%' },
];

const stats = [
  { count: 4, label: 'Projects' },
  { count: 16, label: 'Certificates' },
  { count: 1.4, label: 'Years of Experience' },
  { count: 4, label: 'Scientific Articles' },
];

const techCards = [
  { icon: 'fab fa-js', title: 'JavaScript', desc: 'ES6+, Node.js, TypeScript' },
  { icon: 'fab fa-react', title: 'React', desc: 'Next.js, Redux, React Native' },
  { icon: 'fas fa-database', title: 'Database', desc: 'MongoDB, MySQL, PostgreSQL' },
  { icon: 'fab fa-node-js', title: 'Node.js', desc: 'Express, NestJS, REST API' },
  { icon: 'fab fa-php', title: 'PHP', desc: 'Laravel, CodeIgniter' },
  { icon: 'fab fa-python', title: 'Python', desc: 'Django, Flask, FastAPI, Machine Learning' },
];

const softwareData = [
  { name: 'Photoshop', icon: 'https://img.icons8.com/color/48/000000/adobe-photoshop.png' },
  { name: 'Illustrator', icon: 'https://img.icons8.com/color/48/000000/adobe-illustrator.png' },
  { name: 'Premiere Pro', icon: 'https://img.icons8.com/color/48/000000/adobe-premiere-pro.png' },
  { name: 'Figma', icon: 'https://img.icons8.com/color/48/000000/figma.png' },
  { name: 'VS Code', icon: 'https://img.icons8.com/color/48/000000/visual-studio-code-2019.png' },
  { name: 'Git', icon: 'https://img.icons8.com/color/48/000000/git.png' },
  { name: 'Docker', icon: 'https://img.icons8.com/color/48/000000/docker.png' },
  { name: 'Postman', icon: 'https://img.icons8.com/?size=100&id=QEQQKirln6Tf&format=png&color=000000' },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const skillsRef = useRef(null);
  const statsAnimated = useRef(false);
  const skillsAnimated = useRef(false);

  // Animate stat counters
  const animateStats = useCallback(() => {
    if (statsAnimated.current) return;
    statsAnimated.current = true;
    const statElements = document.querySelectorAll('.stat-number');
    statElements.forEach((stat) => {
      const target = parseFloat(stat.getAttribute('data-count'));
      const isDecimal = target % 1 !== 0;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          clearInterval(counter);
          stat.textContent = isDecimal ? target.toFixed(1) : target;
        } else {
          stat.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        }
      }, 16);
    });
  }, []);

  // Animate skill bars
  const animateSkillBars = useCallback(() => {
    if (skillsAnimated.current) return;
    skillsAnimated.current = true;
    const bars = document.querySelectorAll('.skill-progress');
    bars.forEach((bar) => {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = progress;
    });
  }, []);

  useEffect(() => {
    const statsSection = statsRef.current;
    const skillsSection = skillsRef.current;

    // Observer for stats — observe the stats container directly with low threshold
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
            aboutObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    // Observer for skill bars
    const skillsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillBars();
            skillsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (statsSection) aboutObserver.observe(statsSection);
    if (skillsSection) skillsObserver.observe(skillsSection);

    return () => {
      if (statsSection) aboutObserver.unobserve(statsSection);
      if (skillsSection) skillsObserver.unobserve(skillsSection);
    };
  }, [animateStats, animateSkillBars]);

  // Ticker animation
  useEffect(() => {
    const tickerTop = document.getElementById('tickerTop');
    const tickerBottom = document.getElementById('tickerBottom');
    if (!tickerTop || !tickerBottom) return;

    const createSoftwareItem = (software) =>
      `<div class="software-item">
        <img src="${software.icon}" class="software-icon" alt="${software.name}"/>
        <span>${software.name}</span>
      </div>`;

    const allItemsHTML = softwareData.map(createSoftwareItem).join('');
    const quadrupleHTML = allItemsHTML + allItemsHTML + allItemsHTML + allItemsHTML;
    tickerTop.innerHTML = quadrupleHTML;
    tickerBottom.innerHTML = quadrupleHTML;

    const duration = softwareData.length * 3;
    const style = document.createElement('style');
    style.textContent = `
      @keyframes tickerScrollTopToBottom {
        0% { transform: translateX(0); }
        100% { transform: translateX(-25%); }
      }
      @keyframes tickerScrollBottomToTop {
        0% { transform: translateX(-25%); }
        100% { transform: translateX(0); }
      }
      .ticker-track {
        will-change: transform;
        display: flex;
        gap: 1rem;
      }
      .ticker-track.top {
        animation: tickerScrollTopToBottom ${duration}s linear infinite;
      }
      .ticker-track.bottom {
        animation: tickerScrollBottomToTop ${duration}s linear infinite;
      }
      .ticker-track:hover {
        animation-play-state: paused;
      }
      .ticker {
        -webkit-mask-image: linear-gradient(to right, transparent, black 3%, black 97%, transparent);
        mask-image: linear-gradient(to right, transparent, black 3%, black 97%, transparent);
      }
    `;
    document.head.appendChild(style);

    return () => {
      if (style.parentNode) {
        document.head.removeChild(style);
      }
    };
  }, []);

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title animate-in">About Me</h2>
        <div className="about-content">
          <div className="about-text animate-in">
            <h3>Biography</h3>
            <p>
              I am a Full Stack Developer with expertise in frontend and backend development. I have a
              passion for creating innovative and user-beneficial technology solutions.
            </p>
            <p>
              With an educational background in Computer Science and work experience at various technology
              companies, I have developed numerous web applications used by thousands of users.
            </p>
            <p>
              Besides coding, I also enjoy photography, traveling, and reading books about the latest technology.
            </p>
            <div className="about-stats" ref={statsRef}>
              {stats.map((stat, index) => (
                <div className="stat-item animate-in" key={index}>
                  <div className="stat-number" data-count={stat.count}>
                    0
                  </div>
                  <div className="stat-text">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-tech animate-in">
            <h3>Technical Skills</h3>
            <div className="skills" ref={skillsRef}>
              {skills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <div className="skill-name">
                    <span>{skill.name}</span>
                    <span>{skill.progress}</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-progress" data-progress={skill.progress}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="tech-section">
              {/* Programming Languages */}
              <div className="programming-carousel-wrapper">
                <h3>Programming Languages</h3>
                <div className="tech-grid" id="programmingGrid">
                  {techCards.map((card, index) => (
                    <div className="tech-card" key={index}>
                      <i className={`${card.icon} tech-icon`}></i>
                      <h4>{card.title}</h4>
                      <p>{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="software-title">Software Proficiency</h3>

              {/* Ticker Container */}
              <div className="ticker">
                <div className="ticker-track top" id="tickerTop"></div>
                <div className="ticker-track bottom" id="tickerBottom"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
