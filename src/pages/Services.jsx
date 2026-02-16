import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const services = [
    {
      label: 'Service 01',
      title: 'Architectural Design',
      description: 'Our architectural design services transform your vision into detailed, functional, and aesthetically stunning blueprints.',
      features: [
        'Conceptual Design & Visualization',
        '3D Modeling & Renderings',
        'Space Planning & Layout Optimization',
        'Sustainable Design Solutions',
        'Building Code Compliance'
      ]
    },
    {
      label: 'Service 02',
      title: 'Construction Consultancy',
      description: 'Navigate the complexities of construction with confidence through our expert consultancy services.',
      features: [
        'Project Feasibility Studies',
        'Construction Planning & Scheduling',
        'Quality Control & Assurance',
        'Cost Estimation & Budget Management',
        'Contractor Selection & Management'
      ]
    },
    {
      label: 'Service 03',
      title: 'Structural Engineering',
      description: 'Safety, stability, and structural integrity are at the core of everything we build.',
      features: [
        'Structural Analysis & Calculations',
        'Foundation Design',
        'Load-Bearing Systems',
        'Seismic & Wind Load Analysis',
        'Renovation & Retrofit Engineering'
      ]
    },
    {
      label: 'Service 04',
      title: 'Project Planning & Management',
      description: 'Successful projects begin with meticulous planning and expert project management.',
      features: [
        'Comprehensive Project Planning',
        'Timeline Development & Management',
        'Resource Allocation',
        'Risk Assessment & Mitigation',
        'Progress Monitoring & Reporting'
      ]
    }
  ];

  return (
    <div className="page services-page">
      <section className="page-hero">
        <div className="geometric-pattern"></div>
        <motion.div 
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">Comprehensive Engineering Solutions</p>
        </motion.div>
      </section>

      {services.map((service, index) => (
        <section key={index} className={`service-detail ${index % 2 === 0 ? 'even' : 'odd'}`}>
          <div className="container">
            <motion.div 
              className="service-content"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="service-text">
                <span className="section-label">{service.label}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="service-image"></div>
            </motion.div>
          </div>
        </section>
      ))}

      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss how our services can bring your vision to life</p>
            <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
