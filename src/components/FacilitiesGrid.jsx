import React from 'react';
import { ConciergeBell, Wifi, Key, Coffee, Waves, Dumbbell } from 'lucide-react';
import { FACILITIES_DATA } from '../data/hotelData';

const iconMap = {
  ConciergeBell: ConciergeBell,
  Wifi: Wifi,
  Key: Key,
  Coffee: Coffee,
  Waves: Waves,
  Dumbbell: Dumbbell
};

export default function FacilitiesGrid() {
  return (
    <section className="facilities-section" id="facilities">
      <div className="container">
        <div className="section-title">
          <img
            src="https://wp.ditsolution.net/royella-multipurpose/wp-content/uploads/2023/10/section-shape1.png"
            alt="Decoration"
            className="section-shape"
          />
          <h5 className="subtitle">Hotel's Amenities</h5>
          <h2 className="title">Complete & Best Facilities</h2>
          <p className="description">
            Experience our comprehensive suite of luxury services designed to make your stay effortless, relaxing, and memorable.
          </p>
        </div>

        <div className="facilities-grid">
          {FACILITIES_DATA.map((item) => {
            const IconComponent = iconMap[item.icon] || Wifi;
            return (
              <div key={item.id} className="facility-card">
                <div className="facility-icon">
                  <IconComponent size={36} />
                </div>
                <h4 className="facility-name">{item.name}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
