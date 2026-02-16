import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      category: 'residential',
      title: 'Modern Residential Complex',
      description: 'Contemporary living space featuring sustainable design and innovative architectural elements.',
      location: 'Cairo',
      year: '2024',
      area: '5,000 m²'
    },
    {
      category: 'commercial',
      title: 'Corporate Headquarters',
      description: 'Sustainable office design with state-of-the-art facilities and innovative workspace solutions.',
      location: 'Alexandria',
      year: '2025',
      area: '8,500 m²'
    },
    {
      category: 'cultural',
      title: 'Cultural Center',
      description: 'A landmark structure celebrating local heritage and community.',
      location: 'Giza',
      year: '2023',
      area: '12,000 m²'
    },
    {
      category: 'residential',
      title: 'Luxury Villa Estate',
      description: 'Exclusive waterfront villas combining elegant design with premium amenities.',
      location: 'North Coast',
      year: '2024',
      area: '15,000 m²'
    },
    {
      category: 'commercial',
      title: 'Shopping & Entertainment Complex',
      description: 'Multi-level retail and entertainment destination.',
      location: 'New Cairo',
      year: '2025',
      area: '25,000 m²'
    },
    {
      category: 'industrial',
      title: 'Manufacturing Facility',
      description: 'State-of-the-art production facility designed for operational efficiency.',
      location: '6th October',
      year: '2023',
      area: '20,000 m²'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="page projects-page">
      <section className="page-hero">
        <div className="geometric-pattern"></div>
        <motion.div 
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Our Projects</h1>
          <p className="page-subtitle">Portfolio of Excellence</p>
        </motion.div>
      </section>

      <section className="projects-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-label">Portfolio</span>
            <h2 className="section-title">Featured Work</h2>
          </div>
          
          <div className="filter-buttons">
            {['all', 'residential', 'commercial', 'cultural', 'industrial'].map((cat) => (
              <motion.button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </motion.button>
            ))}
          </div>

          <motion.div className="projects-gallery" layout>
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  className="project-card"
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="project-image">
                    <div className="placeholder-image"></div>
                  </div>
                  <div className="project-overlay">
                    <span className="project-category">{project.category}</span>
                    <div className="project-details">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-meta">
                        <div className="meta-item">
                          <span className="meta-label">Location</span>
                          <span className="meta-value">{project.location}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Year</span>
                          <span className="meta-value">{project.year}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Area</span>
                          <span className="meta-value">{project.area}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Let's Create Something Extraordinary</h2>
            <p>Ready to discuss your next project?</p>
            <Link to="/contact" className="btn btn-primary">Start Your Project</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
