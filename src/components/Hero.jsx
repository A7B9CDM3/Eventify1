import React from 'react';
import './hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Discover amazing events near you</h1>
        <p className="hero-sub">Find concerts, workshops, meetups and more — curated just for you.</p>
        <div className="hero-actions">
          <a className="button" href="/events">Browse Events</a>
          <a className="button outline" href="/contact">Host an Event</a>
        </div>
      </div>
      <div className="hero-graphics" aria-hidden>
        <svg width="480" height="260" viewBox="0 0 480 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ff9800" />
              <stop offset="1" stopColor="#ff6a88" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="480" height="260" rx="20" fill="url(#g1)" opacity="0.12" />
          <circle cx="380" cy="60" r="48" fill="#fff" opacity="0.08" />
          <circle cx="420" cy="180" r="28" fill="#fff" opacity="0.06" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
