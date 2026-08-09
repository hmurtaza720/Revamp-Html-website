import React, { useState, useEffect } from 'react';
import { ChevronUp, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Share2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/hotelData';

export default function Footer({ onNavigate }) {
  const [showTop, setShowTop] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3500);
    }
  };

  return (
    <>
      {/* Top Gold Partner Bar */}
      <div className="royella-partner-bar">
        <div className="container">
          <div className="partner-logos-wrap">
            <div>🛡️ HOTELLAX</div>
            <div>👑 LUXURYOUS</div>
            <div>⚜️ ROYELLA</div>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <footer className="royella-main-footer">
        <div className="container">
          <div className="footer-content-grid">
            {/* Left Contact Box Card */}
            <div className="footer-contact-card">
              <img
                src="https://wp.ditsolution.net/royella-multipurpose/wp-content/uploads/2023/12/logo-default.png"
                alt="Royella Logo"
              />
              <h4 className="footer-card-title">CONTACT INFO</h4>

              <div className="footer-contact-item">
                <Phone size={16} />
                <span>+980 (1234) 567 220</span>
              </div>

              <div className="footer-contact-item">
                <Mail size={16} />
                <span>example@yahoo.com</span>
              </div>

              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>102/B New Elephant Rd Dhaka - 1212</span>
              </div>

              {/* Social Icons */}
              <div className="footer-social-row">
                <a href="#fb" className="footer-social-btn" onClick={(e) => e.preventDefault()}><Facebook size={16} /></a>
                <a href="#tw" className="footer-social-btn" onClick={(e) => e.preventDefault()}><Twitter size={16} /></a>
                <a href="#ig" className="footer-social-btn" onClick={(e) => e.preventDefault()}><Instagram size={16} /></a>
                <a href="#pt" className="footer-social-btn" onClick={(e) => e.preventDefault()}><Share2 size={16} /></a>
              </div>
            </div>

            {/* Useful Links Column */}
            <div>
              <h4 className="footer-column-heading">USEFUL LINKS</h4>
              <ul className="footer-useful-links">
                <li><a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}>• About Hotel</a></li>
                <li><a href="#rooms" onClick={(e) => { e.preventDefault(); onNavigate('rooms'); }}>• Rooms & Suites</a></li>
                <li><a href="#reservations" onClick={(e) => { e.preventDefault(); onNavigate('rooms'); }}>• Reservations</a></li>
                <li><a href="#news" onClick={(e) => { e.preventDefault(); onNavigate('news'); }}>• News & Blogs</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>• Contact</a></li>
              </ul>
            </div>

            {/* Gallery Column */}
            <div>
              <h4 className="footer-column-heading">GALLERY</h4>
              <div className="footer-gallery-grid">
                {GALLERY_IMAGES.slice(0, 6).map((img, idx) => (
                  <img key={idx} src={img} alt={`Footer thumbnail ${idx + 1}`} />
                ))}
              </div>
            </div>

            {/* Newsletter Column */}
            <div className="footer-newsletter-box">
              <h4 className="footer-column-heading">NEWSLETTER</h4>
              <p>Subscribe our Newsletter</p>

              {subscribed ? (
                <div style={{ color: 'var(--primary-gold)', fontWeight: 600, fontSize: '0.95rem' }}>
                  ✓ Subscribed successfully!
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    className="footer-newsletter-input"
                    placeholder="Enter Your Email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-royella" style={{ width: '100%', padding: '12px' }}>
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom-copyright">
          <div className="container">
            © 2024, Royella. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Floating Back To Top Button */}
      {showTop && (
        <button className="floating-back-to-top" onClick={scrollToTop} title="Scroll to Top">
          <ChevronUp size={24} />
        </button>
      )}
    </>
  );
}
