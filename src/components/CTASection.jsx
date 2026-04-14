import { useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import './CTASection.css';

function useMiniSparkles(canvasRef) {
  const animRef = useRef();
  const items = useRef([]);
  const r = (a, b) => Math.random() * (b - a) + a;

  const make = useCallback((w, h) => ({
    x: r(0, w), y: r(0, h), radius: r(0.3, 1.8),
    alpha: r(0.3, 0.9), speed: r(0.004, 0.015),
  }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      items.current = Array.from({ length: 80 }, () => make(canvas.width, canvas.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      items.current.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha >= 1 || s.alpha <= 0) s.speed *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(209,184,142,${Math.max(0, s.alpha)})`;
        ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', resize); };
  }, [canvasRef, make]);
}

export default function CTASection() {
  const canvasRef = useRef(null);
  useMiniSparkles(canvasRef);

  return (
    <section className="cta-section">
      <canvas ref={canvasRef} className="cta-sparkle-canvas" />
      <div className="cta-glow cta-glow--left" />
      <div className="cta-glow cta-glow--right" />

      <div className="cta-inner">
        <motion.p
          className="cta-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ✦ Your Transformation Awaits ✦
        </motion.p>

        <motion.h2
          className="cta-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Ready to <em>Glow?</em>
        </motion.h2>

        <motion.p
          className="cta-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Book your appointment at Enrich Family Beauty Salon and experience the difference that 
          expert care and premium products make.
        </motion.p>

        <motion.div
          className="cta-actions"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="#book" className="cta-btn-primary" id="cta-book-btn">
            <span className="cta-moving-fill" />
            <span className="cta-btn-label">Book Now</span>
          </a>
          <a href="tel:+919656256811" className="cta-btn-ghost">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.66-.66a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
            </svg>
            Call Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
