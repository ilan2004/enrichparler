import { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import './StatsBanner.css';

function CountUp({ to, suffix = '', prefix = '', duration = 2.2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const elapsed = (Date.now() - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setCount(Math.round(eased * to));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 10, suffix: '+', label: 'Years of Excellence', icon: '✦' },
  { value: 500, suffix: '+', label: 'Happy Clients', icon: '♡' },
  { value: 20, suffix: '+', label: 'Premium Services', icon: '◈' },
  { value: 4.1, suffix: '/5', label: 'Average Rating', icon: '★' },
];

export default function StatsBanner() {
  return (
    <section className="stats-section">
      <div className="stats-bg-glow" />
      <div className="stats-inner">
        {stats.map((s, i) => (
          <div key={s.label} className="stat-item">
            <span className="stat-icon">{s.icon}</span>
            <p className="stat-number">
              <CountUp to={s.value} suffix={s.suffix} duration={2 + i * 0.2} />
            </p>
            <p className="stat-label">{s.label}</p>
            {i < stats.length - 1 && <div className="stat-divider" />}
          </div>
        ))}
      </div>
    </section>
  );
}
