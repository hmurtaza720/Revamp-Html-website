import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/hotelData';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prevTestimonial = () => {
    setCurrent((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrent((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const activeItem = TESTIMONIALS_DATA[current];

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-title">
          <img
            src="https://wp.ditsolution.net/royella-multipurpose/wp-content/uploads/2023/10/section-shape1.png"
            alt="Decoration"
            className="section-shape"
          />
          <h5 className="subtitle">Guest Reviews</h5>
          <h2 className="title">What Our Guests Say</h2>
        </div>

        <div className="testimonial-card">
          <div style={{ color: '#ffb400', display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '20px' }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#ffb400" />
            ))}
          </div>

          <p className="testimonial-quote">"{activeItem.quote}"</p>

          <img src={activeItem.avatar} alt={activeItem.author} className="testimonial-avatar" />
          <h4 className="testimonial-author">{activeItem.author}</h4>
          <span className="testimonial-role">{activeItem.role}</span>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '25px' }}>
            <button className="btn-royella-outline" style={{ padding: '8px 16px' }} onClick={prevTestimonial}>
              <ChevronLeft size={20} />
            </button>
            <button className="btn-royella-outline" style={{ padding: '8px 16px' }} onClick={nextTestimonial}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
