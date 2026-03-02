import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Auto Tricks Private Limited.</p>
        <p>Made in India · Designed for safer roads.</p>
      </div>
    </footer>
  );
};