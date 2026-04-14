import './Footer.css';

const footerLinks = {
  'Hair Services': [
    { label: 'Hair Cutting', href: '#' },
    { label: 'Hair Coloring', href: '#' },
    { label: 'Hair Spa', href: '#' },
    { label: 'Hair Botox Treatment', href: '#' },
    { label: 'Hair Smoothing', href: '#' },
  ],
  'Skin & Beauty': [
    { label: 'Facial', href: '#' },
    { label: 'Bleach', href: '#' },
    { label: 'D-Tan', href: '#' },
    { label: 'Waxing', href: '#' },
    { label: 'Warts Removing', href: '#' },
    { label: 'Micro Blading', href: '#' },
  ],
  'Bridal & Nails': [
    { label: 'Bridal Makeup', href: '#' },
    { label: 'Groom Makeup', href: '#' },
    { label: 'Pedicure', href: '#' },
    { label: 'Manicure', href: '#' },
  ],
  'Info': [
    { label: 'About Us', href: '#' },
    { label: 'Gallery', href: '#' },
    { label: 'Book Appointment', href: '#' },
    { label: 'Tips & Advice', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/Elegant gold logo design.png" alt="Enrich Family Beauty Salon" className="footer-logo-img" />
          <p className="footer-tagline">Your Complete Beauty Destination</p>
          <p className="footer-address">
            BPS Building, Near Triveni Super Market<br />
            Cheruthony, Idukki, Kerala 685602<br />
            <a href="tel:+919656256811">+91 96562 56811</a>
          </p>
          <div className="footer-socials">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 320 512" fill="currentColor" width="16" height="16">
                <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 32 32" fill="currentColor" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8.6c-4.1 0-7.4 3.4-7.4 7.4 0 4.1 3.4 7.4 7.4 7.4s7.4-3.4 7.4-7.4c0-4.1-3.3-7.4-7.4-7.4zm0 12.2c-2.6 0-4.8-2.2-4.8-4.8 0-2.6 2.2-4.8 4.8-4.8 2.6 0 4.8 2.2 4.8 4.8 0 2.6-2.2 4.8-4.8 4.8zm9.5-12.5c0 1-.8 1.7-1.7 1.7-1 0-1.7-.8-1.7-1.7 0-1 .8-1.7 1.7-1.7.9 0 1.7.7 1.7 1.7zm4.9 1.7c-.1-2.4-.6-4.4-2.4-6.1-1.7-1.7-3.7-2.3-6.1-2.4-2.4-.1-9.6-.1-12 0s-4.2.7-6 2.4C2.2 5.7 1.7 7.6 1.6 10s-.1 9.5 0 12c.1 2.4.6 4.4 2.4 6.1 1.7 1.7 3.7 2.3 6.1 2.4s9.6.1 12 0c2.4-.1 4.4-.6 6.1-2.4s2.3-3.7 2.4-6.1c-.1-2.5-.1-9.6-.2-12zm-3.1 14.5c-.5 1.3-1.5 2.3-2.7 2.7-1.9.7-6.4.5-8.5.5-2.1 0-6.6.2-8.5-.5-1.3-.5-2.3-1.5-2.7-2.7-.7-1.9-.5-6.4-.5-8.5s-.5-6.6.3-8.5c.5-1.3 1.5-2.3 2.7-2.7 1.9-.7 6.4-.5 8.5-.5s6.6-.2 8.5.5c1.3.5 2.3 1.5 2.7 2.7.7 1.9.5 6.4.5 8.5s.5 6.6-.3 8.5z"/>
              </svg>
            </a>
          </div>
          <a href="#book" className="footer-book-btn">Book Now</a>
        </div>

        {Object.entries(footerLinks).map(([col, links]) => (
          <div key={col} className="footer-col">
            <h4>{col}</h4>
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-newsletter">
        <p>Subscribe for beauty tips, seasonal offers, and exclusive deals.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email address" aria-label="Email" />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Enrich Family Beauty Salon. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
