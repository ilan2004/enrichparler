import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import './Header.css';

const navItems = [
  {
    label: 'Hair Services',
    sub: [
      { label: 'Hair Cutting', href: '#' },
      { label: 'Hair Coloring', href: '#' },
      { label: 'Hair Spa', href: '#' },
      { label: 'Hair Botox Treatment', href: '#' },
      { label: 'Hair Smoothing', href: '#' },
    ],
  },
  {
    label: 'Skin & Beauty',
    sub: [
      { label: 'Facial', href: '#' },
      { label: 'Bleach', href: '#' },
      { label: 'D-Tan', href: '#' },
      { label: 'Waxing', href: '#' },
      { label: 'Warts Removing', href: '#' },
      { label: 'Micro Blading', href: '#' },
    ],
  },
  {
    label: 'Bridal & Nails',
    sub: [
      { label: 'Bridal Makeup', href: '#' },
      { label: 'Groom Makeup', href: '#' },
      { label: 'Pedicure', href: '#' },
      { label: 'Manicure', href: '#' },
    ],
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>

        {/* ── Top announcement strip ── */}
        <div className="announcement-strip">
          <div className="announcement-left">
            <Clock size={11} strokeWidth={1.5} />
            <span>Mon – Sat &nbsp;|&nbsp; 9:00 AM – 8:00 PM</span>
          </div>
          <p className="announcement-center">
            ✦ &nbsp; Walk-ins welcome &amp; appointments available &nbsp; ✦
          </p>
          <div className="announcement-right">
            <a href="https://maps.google.com/?q=Enrich+Family+Beauty+Salon,Idukki" target="_blank" rel="noreferrer">
              <MapPin size={11} strokeWidth={1.5} />
              <span>Idukki, Kerala</span>
            </a>
            <span className="ann-sep">|</span>
            <a href="tel:+919656256811">
              <Phone size={11} strokeWidth={1.5} />
              <span>+91 96562 56811</span>
            </a>
          </div>
        </div>

        {/* ── Main Nav ── */}
        <div className="main-nav-container">
          {/* Left nav */}
          <ul className="nav-links left-links">
            {navItems.slice(0, 2).map((item) => (
              <li
                key={item.label}
                className="nav-item has-mega"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span className="nav-link-text">
                  {item.label} <ChevronDown size={11} strokeWidth={1.5} />
                </span>
                <AnimatePresence>
                  {openMenu === item.label && item.sub && (
                    <motion.div
                      className="mega-nav"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                    >
                      <ul>
                        {item.sub.map((s) => (
                          <li key={s.label}><a href={s.href}>{s.label}</a></li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          {/* Logo center */}
          <a href="#" className="logo-link">
            <img src="/Elegant gold logo design.png" alt="Enrich Family Beauty Salon" className="header-logo-img" />
          </a>

          {/* Right nav */}
          <ul className="nav-links right-links">
            {navItems.slice(2).map((item) => (
              <li
                key={item.label}
                className={`nav-item ${item.sub ? 'has-mega' : ''}`}
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span className="nav-link-text">
                  {item.label} {item.sub && <ChevronDown size={11} strokeWidth={1.5} />}
                </span>
                <AnimatePresence>
                  {openMenu === item.label && item.sub && (
                    <motion.div
                      className="mega-nav right-mega"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                    >
                      <ul>
                        {item.sub.map((s) => (
                          <li key={s.label}><a href={s.href}>{s.label}</a></li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
            <li className="nav-item">
              <a href="#book" className="book-btn">Book Now</a>
            </li>
            <li className="nav-item search-item"><Search size={17} strokeWidth={1.5} /></li>
            <li className="nav-item hamburger-item" onClick={() => setMobileOpen(true)}>
              <Menu size={20} strokeWidth={1.5} />
            </li>
          </ul>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.32 }}
            >
              <button className="close-btn" onClick={() => setMobileOpen(false)}>
                <X size={22} />
              </button>
              <div className="mobile-logo-wrap">
                <img src="/Elegant gold logo design.png" alt="Enrich Family Beauty Salon" className="mobile-logo-img" />
              </div>
              <ul className="mobile-nav">
                {navItems.map((item) => (
                  <li key={item.label} className="mobile-nav-item">
                    <span>{item.label}</span>
                    {item.sub && (
                      <ul className="mobile-sub">
                        {item.sub.map((s) => (
                          <li key={s.label}><a href={s.href}>{s.label}</a></li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <a href="#book" className="mobile-book-btn">Book Appointment</a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
