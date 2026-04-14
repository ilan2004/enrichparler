import './Testimonials.css';

const reviews = [
  { name: 'Priya S.', role: 'Bride', stars: 5, text: 'My bridal makeup was absolutely flawless. I felt like the most beautiful version of myself. The team understood exactly what I wanted!' },
  { name: 'Meena R.', role: 'Regular Client', stars: 5, text: 'The hair coloring here is unmatched. My balayage looks so natural and stunning — I get compliments every single day!' },
  { name: 'Sarah K.', role: 'Skin Care Client', stars: 5, text: 'The facial treatment completely transformed my skin. Two weeks later and I\'m still glowing. Absolutely worth every penny.' },
  { name: 'Divya M.', role: 'Nail Client', stars: 5, text: 'Best pedicure experience I\'ve ever had. The ambiance is relaxing, the team is kind and the results last so long. Love this place!' },
  { name: 'Zara A.', role: 'Hair Client', stars: 5, text: 'Hair Botox treatment completely revived my damaged hair. It\'s silky, shiny and healthy. I cannot stop running my fingers through it!' },
  { name: 'Nisha T.', role: 'Brow Client', stars: 5, text: 'The micro blading results are so natural and precise. My brows look like they were born that way! Highly recommend.' },
  { name: 'Reshma V.', role: 'Regular Client', stars: 5, text: 'The D-Tan treatment is incredible. My skin tone is so even and fresh now. The team is professional and the experience is luxurious.' },
  { name: 'Kavya P.', role: 'Hair Client', stars: 5, text: 'Hair smoothing treatment — absolutely perfect. Zero frizz, super silky. The stylist was skilled and the result exceeded my expectations!' },
];

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#d1b88e">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-stars">
        {Array.from({ length: review.stars }).map((_, i) => <StarIcon key={i} />)}
      </div>
      <p className="review-text">"{review.text}"</p>
      <div className="review-author">
        <div className="review-avatar">{review.name[0]}</div>
        <div>
          <p className="review-name">{review.name}</p>
          <p className="review-role">{review.role}</p>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee-track-outer ${reverse ? 'marquee-reverse' : ''}`}>
      <div className="marquee-track">
        {doubled.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = reviews.slice(0, 4);
  const row2 = reviews.slice(4);

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <p className="testimonials-eyebrow">Client Stories</p>
        <h2>What our clients <em>say</em></h2>
        <p className="testimonials-sub">Real reviews from real people who trust Enrich with their beauty.</p>
      </div>

      <div className="marquee-container">
        <MarqueeRow items={row1} reverse={false} />
        <MarqueeRow items={row2} reverse={true} />
      </div>

      {/* Fade edges */}
      <div className="marquee-fade marquee-fade--left" />
      <div className="marquee-fade marquee-fade--right" />
    </section>
  );
}
