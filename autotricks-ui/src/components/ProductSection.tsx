// src/components/ProductSection.tsx
import React from "react";

const benefits = [
  "Prevents vehicle rollback on slopes & uneven terrain.",
  "Keeps the vehicle steady in bumper-to-bumper traffic.",
  "Works with existing braking systems – no big hardware overhauls.",
  "Gives drivers more confidence on flyovers, ghats and ramps.",
];

const useCases = [
  "Passenger & cargo 3-wheelers",
  "City buses & staff buses",
  "Multi-axle trucks & trailers",
  "Special defence & border vehicles",
];

const steps = [
  {
    title: "Brake applied",
    text: "The driver presses the brake pedal and brings the vehicle to a halt.",
  },
  {
    title: "SBS senses stop",
    text: "SBS detects the stop condition and holds brake pressure automatically.",
  },
  {
    title: "No rollback",
    text: "Even if the pedal is released, the vehicle stays steady on the slope.",
  },
  {
    title: "Smooth move",
    text: "When the driver accelerates, SBS releases smoothly for a normal drive-off.",
  },
];

export const ProductSection: React.FC = () => {
  return (
    <section className="section product-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How Sensible Braking System helps</h2>
          <p className="section-subtitle">
            SBS acts like an intelligent assistant to your existing braking
            system. It doesn&apos;t fight the driver – it quietly supports them
            in the background.
          </p>
        </div>

        <div className="product-grid">
          <div className="product-panel">
            <h3 className="panel-title">Key benefits</h3>
            <ul className="benefits-list">
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="pill-row">
              <span className="pill pill-soft">Retrofit friendly</span>
              <span className="pill pill-soft">Low maintenance</span>
              <span className="pill pill-soft">Driver friendly</span>
            </div>
          </div>

          <div className="product-panel">
            <h3 className="panel-title">Ideal for</h3>
            <div className="card-grid">
              {useCases.map((useCase) => (
                <div className="card card-clickable" key={useCase}>
                  <p>{useCase}</p>
                  <span className="card-arrow">➜</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flow-wrapper">
          <h3 className="panel-title flow-title">SBS in action – step by step</h3>
          <div className="flow-steps">
            {steps.map((step, index) => (
              <div className="flow-step" key={step.title}>
                <div className="flow-step-circle">{index + 1}</div>
                <div className="flow-step-body">
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};