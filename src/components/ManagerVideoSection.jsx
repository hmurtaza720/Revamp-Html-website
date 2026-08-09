import React from 'react';
import { Play } from 'lucide-react';

export default function ManagerVideoSection({ onOpenVideo }) {
  return (
    <section className="video-section">
      <div className="container">
        <button className="play-video-btn" onClick={onOpenVideo} title="Watch Virtual Hotel Tour">
          <Play size={36} fill="#ffffff" style={{ marginLeft: '4px' }} />
        </button>

        <h5 style={{ fontSize: '1rem', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--primary-gold)', marginBottom: '15px' }}>
          Virtual Experience & Manager Statement
        </h5>

        <h2 style={{ fontSize: '3rem', color: '#ffffff', textTransform: 'uppercase', marginBottom: '25px', maxWidth: '800px', margin: '0 auto 25px auto' }}>
          Experience Extraordinary Luxury & Hospitality In California
        </h2>

        <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.15rem', fontStyle: 'italic', maxWidth: '700px', margin: '0 auto 30px auto', fontFamily: 'var(--font-serif)' }}>
          "Our mission at Royella is to offer an authentic sanctuary of warmth, elegance, and timeless comfort where every guest feels truly at home."
        </p>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '15px', background: 'rgba(0,0,0,0.5)', padding: '12px 25px', borderRadius: '50px', border: '1px solid var(--border-gold)' }}>
          <img
            src="https://wp.ditsolution.net/royella-multipurpose/wp-content/uploads/2023/11/call-do-action-img.png"
            alt="Manager John D. Alexon"
            style={{ width: '45px', height: '45px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div style={{ textAlign: 'left' }}>
            <h4 style={{ color: '#ffffff', fontSize: '1.05rem', margin: 0 }}>John D. Alexon</h4>
            <span style={{ fontSize: '0.85rem', color: 'var(--primary-gold)' }}>General Manager</span>
          </div>
        </div>
      </div>
    </section>
  );
}
