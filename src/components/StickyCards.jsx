import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StickyCards.css';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    id: 'card-1',
    tag: 'Trained Professionals',
    title: 'Expert Stylists',
    desc: 'Our team undergoes continuous training to bring you the latest trends and techniques in the beauty industry.',
    // Hairdresser styling client's hair
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&h=560&fit=crop&q=80',
    bg: '#2c2c2c',
  },
  {
    id: 'card-2',
    tag: 'Quality First',
    title: 'Premium Products',
    desc: 'We partner with top-tier global brands to ensure your skin and hair receive the best care possible.',
    // Luxury skincare & cosmetic products
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=700&h=560&fit=crop&q=80',
    bg: '#6a7c73',
  },
  {
    id: 'card-3',
    tag: 'Your Safety',
    title: 'Complete Hygiene',
    desc: 'Strict sanitization protocols and single-use kits guarantee a safe, perfectly hygienic environment for every visit.',
    // Clean professional scissors & salon tools
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&h=560&fit=crop&q=80',
    bg: '#8a6a52',
  },
  {
    id: 'card-4',
    tag: 'Unwind',
    title: 'Relaxing Ambiance',
    desc: 'Step out of the rush and into our serene sanctuary designed to refresh your mind and body.',
    // Serene luxury spa interior
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=700&h=560&fit=crop&q=80',
    bg: '#b08968',
  },
];

export default function StickyCards() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cardEls = cardsRef.current;
    const totalCards = cardEls.length;
    const segmentSize = 1 / totalCards;
    const cardYOffset = 5;
    const cardScaleStep = 0.075;

    // Initial stacked positions
    cardEls.forEach((card, i) => {
      gsap.set(card, {
        xPercent: -50,
        yPercent: -50 + i * cardYOffset,
        scale: 1 - i * cardScaleStep,
      });
    });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: `+=${window.innerHeight * 4}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const activeIndex = Math.min(
          Math.floor(progress / segmentSize),
          totalCards - 1
        );
        const segProgress =
          (progress - activeIndex * segmentSize) / segmentSize;

        cardEls.forEach((card, i) => {
          if (i < activeIndex) {
            gsap.set(card, { yPercent: -250, rotationX: 35 });
          } else if (i === activeIndex) {
            gsap.set(card, {
              yPercent: gsap.utils.interpolate(-50, -200, segProgress),
              rotationX: gsap.utils.interpolate(0, 35, segProgress),
              scale: 1,
            });
          } else {
            const behindIndex = i - activeIndex;
            const currentYOffset = (behindIndex - segProgress) * cardYOffset;
            const currentScale = 1 - (behindIndex - segProgress) * cardScaleStep;
            gsap.set(card, {
              yPercent: -50 + currentYOffset,
              rotationX: 0,
              scale: currentScale,
            });
          }
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section className="sticky-cards-section" ref={sectionRef}>
      <div className="sticky-cards-label">
        <p>Why Choose Us</p>
      </div>

      {cards.map((card, i) => (
        <div
          key={card.id}
          id={card.id}
          className="scard"
          ref={(el) => (cardsRef.current[i] = el)}
          style={{ backgroundColor: card.bg, zIndex: cards.length - i }}
        >
          <div className="scard-col scard-text">
            <p className="scard-tag">{card.tag}</p>
            <h2 className="scard-title">{card.title}</h2>
            <p className="scard-desc">{card.desc}</p>
            <a href="#book" className="scard-btn">Book Now</a>
          </div>
          <div className="scard-col scard-image">
            <img src={card.image} alt={card.title} loading="lazy" />
          </div>
        </div>
      ))}
    </section>
  );
}
