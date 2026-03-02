import React from "react";

export const Navbar: React.FC = () => {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="navbar-left">
          <div className="logo-circle">AT</div>
          <div className="brand">
            <span className="brand-name">Auto Tricks</span>
            <span className="brand-tagline">Infinite Thoughts</span>
          </div>
        </div>

        <nav className="navbar-right">
          <button onClick={() => handleScroll("home")}>Home</button>
          <button onClick={() => handleScroll("product")}>Product</button>
          <button onClick={() => handleScroll("credentials")}>Credentials</button>
          <button onClick={() => handleScroll("trials")}>Trials</button>
          <button
            className="btn btn-primary"
            onClick={() => handleScroll("contact")}
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
};