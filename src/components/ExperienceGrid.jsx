import { motion } from 'framer-motion';
import './ExperienceGrid.css';

const tiles = [
  {
    title: 'Bridal Makeup',
    subtitle: 'Flawless looks for your big day',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=800&fit=crop&q=80',
    href: '#book', span: 'tall',
  },
  {
    title: 'Hair Coloring',
    subtitle: 'Balayage, highlights & vivid colors',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=400&fit=crop&q=80',
    href: '#book',
  },
  {
    title: 'Facials & Skin Care',
    subtitle: 'Glow-boosting treatments for every skin type',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&q=80',
    href: '#book',
  },
  {
    title: 'Hair Spa & Botox',
    subtitle: 'Restore strength, shine & silkiness',
    image: '/images/hair-spa.jpg',
    href: '#book', span: 'tall',
  },
  {
    title: 'Waxing & D-Tan',
    subtitle: 'Smooth skin, fresh confidence',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&h=400&fit=crop&q=80',
    href: '#book',
  },
  {
    title: 'Pedicure & Manicure',
    subtitle: 'Luxury nail care from tip to toe',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop&q=80',
    href: '#book',
  },
];

export default function ExperienceGrid() {
  return (
    <section className="experience-section">
      <div className="experience-header">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="eyebrow">Our Gallery</p>
          <h2>A Glimpse of <em>perfection</em></h2>
          <p className="sub-text">
            Take a look at some of our favorite transformations and our beautiful salon space. 
            We let our work speak for itself.
          </p>
        </motion.div>
      </div>

      <div className="experience-grid">
        {tiles.map((tile, i) => (
          <motion.a key={tile.title} href={tile.href}
            className={`exp-tile ${tile.span === 'tall' ? 'tall' : ''}`}
            initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={{ scale: 1.015 }}
          >
            <img src={tile.image} alt={tile.title} loading="lazy" />
            <div className="exp-overlay" />
            <div className="exp-caption">
              <h3>{tile.title}</h3>
              <p>{tile.subtitle}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
