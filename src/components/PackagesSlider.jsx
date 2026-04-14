import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import 'swiper/css';
import './PackagesSlider.css';

const tabs = ['Hair', 'Skin & Face', 'Bridal', 'Nails'];

const services = {
  'Hair': [
    { title: 'Hair Cutting', desc: 'Expert cuts tailored to your face shape and style. From classic trims to modern transformations.', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=480&h=640&fit=crop&q=80', badge: 'Popular' },
    { title: 'Hair Coloring', desc: 'Vibrant colors, subtle highlights, balayage and ombre — crafted by our expert colorists.', image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=480&h=640&fit=crop&q=80', badge: 'Featured' },
    { title: 'Hair Spa', desc: 'Deep conditioning and restoration treatments that bring life back to tired, damaged hair.', image: '/images/hair-spa.jpg' },
    { title: 'Hair Botox', desc: 'Intensive repair treatment that fills in hair fibers and restores elasticity and shine.', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=480&h=640&fit=crop&q=80', badge: 'New' },
    { title: 'Hair Smoothing', desc: 'Long-lasting smoothing treatment for frizz-free, silky straight hair.', image: 'https://images.unsplash.com/photo-1605980702613-2eaef28bc808?w=480&h=640&fit=crop&q=80' },
  ],
  'Skin & Face': [
    { title: 'Facial', desc: 'Customised facials using premium products for glowing, healthy skin suited to your skin type.', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=480&h=640&fit=crop&q=80', badge: 'Popular' },
    { title: 'Bleach', desc: 'Gentle face and body bleach to lighten skin tone and reveal a brighter complexion.', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=480&h=640&fit=crop&q=80' },
    { title: 'D-Tan', desc: 'Remove sun tan, dark patches and uneven skin tone with our professional D-Tan treatment.', image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=480&h=640&fit=crop&q=80', badge: 'Recommended' },
    { title: 'Waxing', desc: 'Smooth, clean waxing services for full body with the finest quality wax for sensitive skin.', image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=480&h=640&fit=crop&q=80' },
    { title: 'Micro Blading', desc: 'Semi-permanent eyebrow enhancement technique for naturally full, defined brows.', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=480&h=640&fit=crop&q=80', badge: 'Premium' },
    { title: 'Warts Removing', desc: 'Safe and effective removal of skin warts with professional care and precision.', image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=480&h=640&fit=crop&q=80' },
  ],
  'Bridal': [
    { title: 'Bridal Makeup', desc: 'Flawless, long-lasting bridal looks that make you shine on your most special day.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=480&h=640&fit=crop&q=80', badge: 'Signature' },
    { title: 'Groom Makeup', desc: 'Subtle, natural-looking grooming and makeup for the groom to look his absolute best.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=480&h=640&fit=crop&q=80', badge: 'Signature' },
  ],
  'Nails': [
    { title: 'Pedicure', desc: 'Relaxing foot care treatments — from basic to luxury spa pedicure with moisturising massage.', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=480&h=640&fit=crop&q=80', badge: 'Popular' },
    { title: 'Manicure', desc: 'Classic and gel manicures that keep your nails looking polished and beautiful.', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=480&h=640&fit=crop&q=80&sat=-20' },
  ],
};

export default function PackagesSlider() {
  const [activeTab, setActiveTab] = useState('Hair');

  return (
    <section className="packages-section" id="services">
      <div className="packages-inner">

        {/* Header */}
        <div className="packages-top-row">
          <motion.div
            className="packages-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="packages-eyebrow">What We Offer</p>
            <h2><em>Services</em> at a glance</h2>
          </motion.div>

          {/* Rotating badge */}
          <div className="badge-icon-container">
            <svg className="curved-text-svg" viewBox="0 0 300 300" width="150" height="150">
              <defs>
                <path id="curve" d="M 150, 150 m -100, 0 a 100,100 0 0,1 200,0 a 100,100 0 0,1 -200,0" />
              </defs>
              <text fontSize="11.5" fontFamily="Montserrat, sans-serif" letterSpacing="3.5" fill="#6a7c73" textAnchor="middle">
                <textPath startOffset="50%" href="#curve">
                  •  Premium Services  •  Premium Services  •
                </textPath>
              </text>
            </svg>
            <img src="/Elegant gold logo design.png" alt="Enrich" className="badge-center-icon" />
          </div>
        </div>

        {/* Tabs */}
        <motion.ul
          className="packages-tabs"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {tabs.map((tab) => (
            <li
              key={tab}
              className={`tab-item ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {activeTab === tab && (
                <motion.span className="tab-indicator" layoutId="tab-indicator" />
              )}
            </li>
          ))}
        </motion.ul>

        {/* Swiper */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="packages-swiper-wrapper"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Swiper
              modules={[Navigation, A11y]}
              spaceBetween={20}
              slidesPerView={1.3}
              navigation={{ prevEl: '.pkg-prev', nextEl: '.pkg-next' }}
              breakpoints={{
                480: { slidesPerView: 1.6 },
                768: { slidesPerView: 2.5 },
                1024: { slidesPerView: 3.4 },
                1280: { slidesPerView: 4.1 },
              }}
              className="packages-swiper"
            >
              {(services[activeTab] || []).map((svc, i) => (
                <SwiperSlide key={`${activeTab}-${i}`}>
                  <a href="#book" className="package-card">
                    {/* Full-bleed image */}
                    <div className="pkg-img-wrap">
                      <img src={svc.image} alt={svc.title} loading="lazy" />
                      {svc.badge && <span className="pkg-badge">{svc.badge}</span>}
                      {/* Gradient scrim */}
                      <div className="pkg-scrim" />
                      {/* Hover description */}
                      <div className="pkg-hover-desc">
                        <p>{svc.desc}</p>
                      </div>
                      {/* Static bottom info */}
                      <div className="pkg-info">
                        <h3 className="pkg-title">{svc.title}</h3>
                        <span className="pkg-cta">
                          Book Now
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>

            <button className="pkg-prev"><ChevronLeft size={18} strokeWidth={1.5} /></button>
            <button className="pkg-next"><ChevronRight size={18} strokeWidth={1.5} /></button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
