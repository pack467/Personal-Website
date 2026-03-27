'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Terima kasih ${formData.name}! Pesan Anda telah terkirim. Saya akan segera menghubungi Anda melalui email ${formData.email}.`
    );
    setFormData({ name: '', email: '', projectType: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title animate-in">Contact Me</h2>
        <div className="contact-content">
          <div className="contact-info animate-in">
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <h4>Location</h4>
              <p>Medan, Indonesia</p>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d199.14184118649047!2d98.7113358!3d3.5751762!2m3!1f0!2f0!3f0!3m2!1i143!2i143!4f13.1!3m3!1m2!1s0x303131fc56ad45bf%3A0x9d2afee32de3349a!2sTahu%20Isi%20Pa%27Lek!5e0!3m2!1sid!2sid!4v1705680000000!5m2!1sid!2sid"
                width="100%"
                height="150"
                style={{ border: 0, borderRadius: '0.5rem', marginTop: '1rem' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <h4>Email</h4>
              <p>mgalihkhairi1@gmail.com</p>
              <a
                href="mailto:mgalihkhairi1@gmail.com"
                className="btn btn-secondary send-email"
                style={{ marginTop: '1rem', width: '100%' }}
              >
                <i className="fas fa-envelope"></i> Send Email
              </a>
            </div>

            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <h4>Phone</h4>
              <p>+62 856 6406 7463</p>
              <a
                href="tel:+6285664067463"
                className="btn btn-secondary call-now"
                style={{ marginTop: '1rem', width: '100%' }}
              >
                <i className="fas fa-phone"></i> Call Now
              </a>
            </div>

            <div className="social-media-section">
              <h4>Social Media</h4>
              <p>Connect with me through social media:</p>
              <div className="social-links">
                <a href="https://github.com/pack467" className="social-link" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/mhd-galih-khairi-033255181"
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href="https://www.instagram.com/mgalihkhairi"
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="https://www.facebook.com/mhd.g.khairi.3"
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-facebook"></i>
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form animate-in" id="contactForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Full Name"
                id="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Email Address"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <select id="projectType" required value={formData.projectType} onChange={handleChange}>
                <option value="">Select Subject</option>
                <option>Job Offer</option>
                <option>Web Development</option>
                <option>Graphic Design Service</option>
                <option>Video Editing</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                rows="5"
                placeholder="Describe Your Project"
                id="message"
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              <i className="fas fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
