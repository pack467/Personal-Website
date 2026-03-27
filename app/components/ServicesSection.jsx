'use client';

const services = [
  {
    icon: 'fas fa-code',
    title: 'Web Development',
    desc: 'Full-stack web application development from frontend to backend using modern technologies like React, Node.js, and modern databases',
  },
  {
    icon: 'fas fa-palette',
    title: 'Graphic Design',
    desc: 'Professional graphic design services including branding, marketing materials, social media content, and visual identity creation',
  },
  {
    icon: 'fas fa-film',
    title: 'Video Editing',
    desc: 'Professional video editing and post-production services including motion graphics, color grading, and visual effects',
  },
  {
    icon: 'fas fa-tools',
    title: 'Hardware & Software Troubleshooting',
    desc: 'Comprehensive hardware and software troubleshooting, system maintenance, and technical support solutions',
  },
  {
    icon: 'fas fa-paint-brush',
    title: 'UI & UX Design',
    desc: 'Intuitive user interface and optimal user experience design based on research and modern design principles',
  },
  {
    icon: 'fas fa-cube',
    title: '3D Modeling',
    desc: '3D character modeling, environment design, and asset creation for games, virtual reality, and digital media',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title animate-in">Services</h2>

        <div className="services-container">
          <div className="services-grid" id="servicesGrid">
            {services.map((service, index) => (
              <div className="service-item animate-in" key={index}>
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <h3>{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
