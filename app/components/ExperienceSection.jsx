'use client';

const experiences = [
  {
    logo: '/images/Career/Ganesha Operation.png',
    logoAlt: 'Ganesha Operation',
    date: 'December 2025 - March 2026',
    title: 'Staff IT',
    subtitle: 'PT. Ganesha Operation, Medan, Indonesia',
    tasks: [
      'Provided technical support for hardware, software, and network-related issues experienced by staff.',
      'Installed, configured, and maintained operating systems, office applications, and other software.',
      'Performed troubleshooting and maintenance on computers, printers, and other IT devices to ensure optimal performance.',
      'Assisted users in resolving system errors, connectivity issues, and application problems.',
      'Monitored and maintained the stability of local networks and internet connections.',
      'Documented technical issues and solutions to improve future IT support processes.',
    ],
  },
  {
    logo: '/images/Career/DisKominfo.jpg',
    logoAlt: 'Dinas Kominfo',
    date: 'February 2024 – February 2025',
    title: 'Web Developer',
    subtitle: 'Dinas Kominfo, Serdang Bedagai, Indonesia',
    tasks: [
      'Developed and maintained web-based information systems.',
      'Integrated RESTful APIs to improve system communication and performance.',
      'Designed and managed databases using MySQL.',
      'Performed debugging, testing, and optimization to enhance website performance.',
      'Collaborated with the IT team in developing new features.',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="careers" className="section">
      <div className="container">
        <h2 className="section-title">Career Experience</h2>
        <div className="timeline-grid">
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="item-marker"></div>
              <div className="item-content">
                <div className="company-logo">
                  <img src={exp.logo} alt={exp.logoAlt} />
                </div>
                <span className="item-date">{exp.date}</span>
                <h3 className="item-title">{exp.title}</h3>
                <h4 className="item-subtitle">{exp.subtitle}</h4>
                <ul className="item-list">
                  {exp.tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
