import { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page contact-page">
      <section className="page-hero">
        <div className="geometric-pattern"></div>
        <motion.div 
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Get In Touch</h1>
          <p className="page-subtitle">Let's Start a Conversation</p>
        </motion.div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-label">Connect With Us</span>
              <h2>Let's Build Something Great Together</h2>
              <p>
                Whether you're planning a new project, need expert consultation, or simply 
                want to learn more about our services, we're here to help.
              </p>
              
              <div className="info-items">
                <motion.div 
                  className="info-item"
                  whileHover={{ scale: 1.02, x: 10 }}
                >
                  <div className="info-label">Email</div>
                  <div className="info-value">
                    <a href="mailto:info@buildova.com">info@buildova.com</a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="info-item"
                  whileHover={{ scale: 1.02, x: 10 }}
                >
                  <div className="info-label">Phone</div>
                  <div className="info-value">
                    <a href="tel:+201234567890">+20 123 456 7890</a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="info-item"
                  whileHover={{ scale: 1.02, x: 10 }}
                >
                  <div className="info-label">Office Hours</div>
                  <div className="info-value">
                    Sunday - Thursday: 9:00 AM - 6:00 PM
                  </div>
                </motion.div>
                
                <motion.div 
                  className="info-item"
                  whileHover={{ scale: 1.02, x: 10 }}
                >
                  <div className="info-label">Location</div>
                  <div className="info-value">Cairo, Egypt</div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="service">Service Interested In</label>
                  <select 
                    id="service" 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    <option value="architectural-design">Architectural Design</option>
                    <option value="construction-consultancy">Construction Consultancy</option>
                    <option value="structural-engineering">Structural Engineering</option>
                    <option value="project-planning">Project Planning & Management</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                
                <motion.button 
                  type="submit" 
                  className="submit-btn"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
