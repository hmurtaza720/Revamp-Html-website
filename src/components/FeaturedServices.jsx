import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_SERVICES } from '../data/hotelData';

export default function FeaturedServices({ onNavigate }) {
  return (
    <section className="featured-services-section">
      <div className="container">
        {FEATURED_SERVICES.map((item, index) => (
          <div key={item.id} className={`service-row ${index % 2 !== 0 ? 'reverse' : ''}`}>
            <div className="service-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="service-info">
              <div className="service-num">{item.id}</div>
              <h5 className="subtitle">{item.subtitle}</h5>
              <h2 className="title">{item.title}</h2>
              <p className="description" style={{ marginBottom: '25px', color: 'var(--text-muted)' }}>
                {item.description}
              </p>
              <button className="btn-royella-outline" onClick={() => onNavigate('facilities')}>
                Explore Service <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
