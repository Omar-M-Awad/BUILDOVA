import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="geometric-pattern"></div>
        
        <motion.div 
          className="hero-content"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1 className="hero-title" variants={fadeInUp}>
            <span className="title-line">Transform Ideas</span>
            <span className="title-line">Into Reality</span>
          </motion.h1>
          
          <motion.p className="hero-subtitle" variants={fadeInUp}>
            Architectural Engineering Consultancy
          </motion.p>
          
          <motion.p className="hero-description" variants={fadeInUp}>
            Where innovative design meets engineering excellence. 
            We bring your architectural visions to life with precision and creativity.
          </motion.p>
          
          <motion.div className="hero-buttons" variants={fadeInUp}>
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <div className="section-header">
            <motion.span 
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Who We Are
            </motion.span>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Engineering Excellence Since Foundation
            </motion.h2>
          </div>

          <div className="intro-grid">
            <motion.div 
              className="intro-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="lead-text">
                Buildova stands at the intersection of architectural innovation and engineering precision. 
                We transform concepts into structures that inspire, function flawlessly, and stand the test of time.
              </p>
              <p>
                Our consultancy provides comprehensive engineering solutions, from initial design concepts 
                to final construction oversight. With a commitment to excellence and innovation, we help 
                bring your most ambitious architectural projects to life.
              </p>
              <Link to="/about" className="link-arrow">Learn More About Us</Link>
            </motion.div>

            <motion.div 
              className="intro-stats"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="stat-item">
                <div className="stat-number">100+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <div className="container">
          <div className="section-header centered">
            <motion.span 
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Our Expertise
            </motion.span>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Comprehensive Engineering Services
            </motion.h2>
          </div>

          <div className="services-grid">
            {[
              {
                title: 'Architectural Design',
                description: 'Innovative design solutions that blend aesthetics with functionality and sustainability.'
              },
              {
                title: 'Construction Consultancy',
                description: 'Expert guidance through every phase of construction, ensuring quality and efficiency.'
              },
              {
                title: 'Structural Engineering',
                description: 'Precise structural analysis and engineering for safe, durable, and code-compliant buildings.'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>
                  </svg>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/services" className="btn btn-primary">Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Ready to Build Your Vision?</h2>
            <p>Let's discuss how we can bring your architectural project to life</p>
            <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
