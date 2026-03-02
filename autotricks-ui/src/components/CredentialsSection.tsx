import React from "react";

const credentials = [
  {
    title: "IEI-KSC Technology Excellence Award",
    year: "2014",
    desc: "Recognised for innovative automotive braking technology.",
  },
  {
    title: "ICAT Certified",
    year: "2015",
    desc: "Tested and certified by the International Centre for Automotive Technology.",
  },
  {
    title: "ARAI Certified",
    year: "2017",
    desc: "Certified by the Automotive Research Association of India.",
  },
  {
    title: "AIS 169 Compliance",
    year: "2022",
    desc: "Compliant with Automotive Industry Standard 169 for adapted vehicles.",
  },
];

export const CredentialsSection: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Credentials &amp; Certifications</h2>
        <p className="section-subtitle">
          Tested, certified, and recognised by leading automotive institutions.
        </p>

        <div className="card-grid">
          {credentials.map((item) => (
            <div className="card card-credential" key={item.title}>
              <div className="card-header">
                <h3>{item.title}</h3>
                <span className="chip">{item.year}</span>
              </div>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};