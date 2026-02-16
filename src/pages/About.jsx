import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="page about-page">
      <section className="page-hero">
        <div className="geometric-pattern"></div>
        <motion.div 
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">About Buildova</h1>
          <p className="page-subtitle">Our Story & Vision</p>
        </motion.div>
      </section>

      <section className="story-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">Building Dreams Into Reality</h2>
          </div>
          <motion.div 
            className="story-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p>
              Buildova was founded on a simple yet powerful belief: that exceptional architecture 
              begins with the perfect fusion of creative vision and engineering precision.
            </p>
            <p>
              Our consultancy emerged from a passion for transforming ideas into structures that 
              not only stand the test of time but inspire those who experience them. We understand 
              that every project tells a story, and our role is to ensure that story is told through 
              impeccable design, innovative solutions, and unwavering attention to detail.
            </p>
            <p>
              From modest residential projects to ambitious commercial developments, we bring the 
              same level of dedication and expertise to every endeavor. Our team of experienced 
              engineers and designers work collaboratively with clients, architects, and contractors 
              to deliver results that exceed expectations.
            </p>
            <p>
              At Buildova, we don't just build structures—we create landmarks, craft experiences, 
              and shape environments where people live, work, and thrive.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-label">Core Values</span>
            <h2 className="section-title">What Defines Us</h2>
          </div>
          <div className="values-grid">
            {[
              { number: '01', title: 'Excellence', description: 'We pursue the highest standards in every project, from initial concept to final delivery.' },
              { number: '02', title: 'Innovation', description: 'We embrace cutting-edge technologies and creative solutions to push boundaries.' },
              { number: '03', title: 'Integrity', description: 'Transparency and honesty form the foundation of all our relationships.' },
              { number: '04', title: 'Sustainability', description: 'We integrate environmentally responsible practices into every design.' },
              { number: '05', title: 'Collaboration', description: 'Great results come from great partnerships and teamwork.' },
              { number: '06', title: 'Client Focus', description: 'Your vision drives our work. We deliver solutions that align with your goals.' }
            ].map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="value-number">{value.number}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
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
            <h2>Let's Build Together</h2>
            <p>Ready to start your next project with a team that cares?</p>
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
