import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProductSection } from "./components/ProductSection";
import { CredentialsSection } from "./components/CredentialsSection";
import { TrialsSection } from "./components/TrialsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

const App: React.FC = () => {
  return (
    <div className="app">
      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="product">
          <ProductSection />
        </section>

        <section id="credentials">
          <CredentialsSection />
        </section>

        <section id="trials">
          <TrialsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;