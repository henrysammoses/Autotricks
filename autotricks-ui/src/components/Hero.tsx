// src/components/Hero.tsx
import React from "react";

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="hero">
      <div className="hero-bg-orbit" />
      <div className="hero-inner container">
        <div className="hero-content">
          <span className="hero-pill hero-pill-animated">
            <span className="pill-dot" />
            Smart braking for Indian roads
          </span>

          <h1>
            Stop rollbacks.
            <br />
            <span className="gradient-text">Start sensible braking.</span>
          </h1>

          <p className="hero-text">
            Sensible Braking System (SBS) is an add-on safety tech that keeps
            vehicles rock steady on slopes and in traffic – from auto rickshaws
            to multi-axle trucks.
          </p>

          <div className="hero-actions">
            <button
              className="btn btn-primary btn-glow"
              onClick={() => scrollTo("product")}
            >
              Explore SBS
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => scrollTo("contact")}
            >
              Book a demo
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <span className="stat-value">10+</span>
              <span className="stat-label">Years of R&amp;D</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">7+</span>
              <span className="stat-label">Major field trials</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">4</span>
              <span className="stat-label">Key certifications</span>
            </div>
          </div>

          <div className="hero-badges">
            <span>ICAT &amp; ARAI Tested</span>
            <span>AIS 169 Compliant</span>
            <span>Made in India</span>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-card hero-card-float">
            <div className="hero-card-header">
              <span className="hero-chip">Live scenario</span>
              <span className="hero-status">
                <span className="status-dot" /> Hill-start assist
              </span>
            </div>

            <div className="hero-road-wrapper">
              <div className="hero-road" />
              <div className="hero-vehicle">
                <span className="vehicle-label">SBS Active</span>
              </div>
            </div>

            <div className="hero-card-footer">
              <p>No rollback on a 12° incline – even after releasing the pedal.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};