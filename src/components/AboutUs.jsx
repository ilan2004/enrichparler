import { motion } from 'framer-motion';
import './AboutUs.css';

export default function AboutUs() {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div className="about-image-col">
          <motion.div
            className="about-image-wrap"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop&q=80" 
              alt="Enrich Family Beauty Salon Interior" 
              loading="lazy" 
            />
            <div className="about-experience-badge">
              <span>10+</span>
              <p>Years of<br/>Excellence</p>
            </div>
          </motion.div>
        </div>

        <div className="about-text-col">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="about-eyebrow">Our Story</p>
            <h2>More than just a salon, it's an <em>experience.</em></h2>
            
            <div className="about-divider"></div>
            
            <p className="about-desc">
              Welcome to <strong>Enrich Family Beauty Salon</strong>, where passion for beauty meets expert craftsmanship. Since our inception, we have been dedicated to providing a luxurious, welcoming space where every client feels pampered and valued.
            </p>
            <p className="about-desc">
              Our team of highly trained stylists, makeup artists, and skincare experts believe in enhancing your natural beauty. We use only premium, globally-recognized products to ensure you get the safest, most effective treatments available.
            </p>
            
            <ul className="about-list">
              <li>Relaxing, premium environment</li>
              <li>Personalized beauty consultations</li>
              <li>Uncompromising hygiene standards</li>
              <li>Commitment to continuous learning & trends</li>
            </ul>

            <a href="#book" className="about-btn">Book Your Visit</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
