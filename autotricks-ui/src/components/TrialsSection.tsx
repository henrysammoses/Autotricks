// src/components/TrialsSection.tsx
import React from "react";

const trials = [
  {
    org: "ASC Centre & College",
    place: "Bangalore · Ministry of Defence",
    tag: "Defence trial",
  },
  {
    org: "Border Security Force (BSF)",
    place: "New Delhi",
    tag: "Security forces",
  },
  {
    org: "Police D & M School (KSP)",
    place: "Karnataka",
    tag: "Police training",
  },
  {
    org: "Motor Transport Wing",
    place: "Kerala State Police",
    tag: "State transport",
  },
  {
    org: "Neyveli Lignite Corporation (NLC)",
    place: "Tamil Nadu",
    tag: "Industrial fleet",
  },
  {
    org: "Institute of Road Transport (IRT)",
    place: "Chennai",
    tag: "Testing & training",
  },
  {
    org: "Metropolitan Transport Corporation (MTC)",
    place: "Chennai",
    tag: "City buses",
  },
];

export const TrialsSection: React.FC = () => {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Trials &amp; deployments</h2>
          <p className="section-subtitle">
            SBS has been demonstrated and evaluated across defence, police and
            public transport fleets – proving its value in real Indian
            conditions.
          </p>
        </div>

        <div className="trial-scroller-wrapper">
          <div className="trial-scroller">
            {trials.map((item) => (
              <div className="trial-card-interactive" key={item.org}>
                <div className="trial-tag">{item.tag}</div>
                <h3>{item.org}</h3>
                <p>{item.place}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="trial-note">
          Looking to evaluate SBS in your fleet?{" "}
          <span className="linkish">Talk to us about pilot programs.</span>
        </p>
      </div>
    </section>
  );
};