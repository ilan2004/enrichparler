import { motion } from 'framer-motion';
import './BlogSection.css';

const posts = [
  {
    title: '5 Tips for Healthy, Shiny Hair',
    excerpt: 'Discover the expert habits and treatments that keep your hair stronger, softer, and more lustrous every single day.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=700&fit=crop&q=80',
    date: 'March 2026',
    category: 'Hair Care',
    href: '#',
  },
  {
    title: 'How to Prep for Your Bridal Makeup',
    excerpt: 'A complete guide to pre-bridal skin care, treatments and timelines to ensure you look flawless on your wedding day.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=700&fit=crop&q=80',
    date: 'April 2026',
    category: 'Bridal',
    href: '#',
  },
  {
    title: 'Micro Blading — What to Expect',
    excerpt: 'Everything you need to know before your first micro blading appointment — from the procedure to aftercare and results.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=700&fit=crop&q=80',
    date: 'February 2026',
    category: 'Skin',
    href: '#',
  },
];

export default function BlogSection() {
  const [featured, ...rest] = posts;

  return (
    <section className="blog-section" id="blog">
      <div className="blog-inner">
        <motion.div
          className="blog-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="blog-eyebrow">Beauty Tips & Advice</p>
          <h2>From Our <em>Experts</em></h2>
        </motion.div>

        <div className="blog-layout">
          {/* Featured large card */}
          <motion.a
            href={featured.href}
            className="blog-featured"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="blog-featured-img">
              <img src={featured.image} alt={featured.title} loading="lazy" />
              <span className="blog-cat-badge">{featured.category}</span>
            </div>
            <div className="blog-featured-body">
              <span className="blog-date">{featured.date}</span>
              <h3 className="blog-featured-title">{featured.title}</h3>
              <p className="blog-excerpt">{featured.excerpt}</p>
              <span className="blog-read-more">
                Read Article
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </motion.a>

          {/* Side cards */}
          <div className="blog-side">
            {rest.map((post, i) => (
              <motion.a
                key={post.title}
                href={post.href}
                className="blog-side-card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="blog-side-img">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="blog-side-body">
                  <div className="blog-side-meta">
                    <span className="blog-cat-tag">{post.category}</span>
                    <span className="blog-date-small">{post.date}</span>
                  </div>
                  <h3 className="blog-side-title">{post.title}</h3>
                  <p className="blog-side-excerpt">{post.excerpt}</p>
                  <span className="blog-read-more">
                    Read Article
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
