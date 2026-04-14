import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Hero.css';

const WORDS = ['Bridal Makeup', 'Hair Coloring', 'Skin Facials', 'Nail Art', 'Hair Smoothing'];

const lines = [
  { plain: 'Look', italic: 'Beautiful.' },
  { plain: 'Feel', italic: 'Confident.' },
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      {/* Video background */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80&fit=crop"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-hair-stylist-taking-care-of-her-client-s-hair-40105-large.mp4"
          type="video/mp4"
        />
        {/* Fallback source */}
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-woman-getting-her-hair-done-at-a-salon-40111-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Layers */}
      <div className="hero-overlay" />
      <div className="hero-spotlight hero-spotlight--left" />
      <div className="hero-spotlight hero-spotlight--right" />

      {/* Content */}
      <div className="hero-content">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          ✦ &nbsp; Your Complete Beauty Destination &nbsp; ✦
        </motion.p>

        {/* 2-line headline */}
        <h1 className="hero-headline">
          {lines.map((line, li) => (
            <motion.span
              key={li}
              className="hero-line"
              initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.4 + li * 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-word-plain">{line.plain}</span>
              <span className="hero-word-italic">{line.italic}</span>
            </motion.span>
          ))}
        </h1>

        {/* Flip words */}
        <motion.div
          className="hero-flip-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        >
          <span className="hero-flip-label">Expert&nbsp;</span>
          <span className="hero-flip-slot">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                className="hero-flip-word"
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                {WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <a href="#book" className="hero-moving-btn" id="hero-book-btn">
            <span className="moving-border-fill" />
            <span className="moving-btn-text">Book Appointment</span>
          </a>
          <a href="#services" className="hero-ghost-btn">Explore Services</a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="scroll-arrow"
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        aria-label="Scroll down"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.button>
    </section>
  );
}
