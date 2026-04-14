import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './HorizontalSlider.css';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=960&h=600&fit=crop&q=80',
    title: 'Bridal Makeup Excellence',
    subtitle: 'Timeless looks for your perfect day',
  },
  {
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=960&h=600&fit=crop&q=80',
    title: 'Premium Hair Treatments',
    subtitle: 'Botox, Smoothing, Spa & more',
  },
  {
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=960&h=600&fit=crop&q=80',
    title: 'Advanced Skin Care',
    subtitle: 'Facials, D-Tan, Bleach & Micro Blading',
  },
  {
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=960&h=600&fit=crop&q=80',
    title: 'Nail Artistry',
    subtitle: 'Manicure & Pedicure Luxury',
  },
];

export default function HorizontalSlider() {
  return (
    <section className="h-slider-section">
      <div className="h-slider-text">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <p className="h-slider-eyebrow">A Place to Transform</p>
          <h2>Experience<br /><em>the difference</em></h2>
          <p className="h-slider-body">
            At Enrich Family Beauty Salon, we bring together expert stylists, premium products and a
            warm welcoming environment — so every visit leaves you feeling confident and beautiful.
          </p>
          <a href="#services" className="outline-btn">Explore All Services</a>
        </motion.div>
      </div>

      <motion.div className="h-slider-carousel" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}>
        <Swiper
          modules={[Navigation, Autoplay, A11y]}
          spaceBetween={16} slidesPerView={1.15} navigation loop
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{ 640: { slidesPerView: 1.4 }, 900: { slidesPerView: 1.8 } }}
          className="hs-swiper"
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="hs-slide">
                <img src={slide.image} alt={slide.title} loading="lazy" />
                <div className="hs-caption"><h3>{slide.title}</h3><p>{slide.subtitle}</p></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}
