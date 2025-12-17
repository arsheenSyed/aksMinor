import React from "react";
import "./FooterSiteMap.css";

const Sitemap = () => {
  return (
    <div className="sitemap-container">
      <h1 className="sitemap-title">Sitemap</h1>

      {/* About the Firm */}
      <div className="sitemap-section">
        <h2>About the Firm</h2>
        <div className="underline"></div>
        <ul>
          <li>Overview</li>
          <li>Vision & Values</li>
          <li>Our Clients</li>
        </ul>
      </div>

      {/* Practice Areas */}
      <div className="sitemap-section">
        <h2>Practice Areas</h2>
        <div className="underline"></div>
        <ul>
          <li>Antitrust & Competition Law</li>
          <li>Arbitration</li>
          <li>Litigation</li>
          <li>Corporate & Commercial Law</li>
          <li>Banking & Finance</li>
          <li>Intellectual Property</li>
          <li>Real Estate</li>
          <li>Employment Law</li>
          <li>Technology Laws</li>
        </ul>
      </div>

      {/* Team */}
      <div className="sitemap-section">
        <h2>Our Team</h2>
        <div className="underline"></div>
        <ul>
          <li>Partners</li>
          <li>Associates</li>
          <li>Support Staff</li>
        </ul>
      </div>

      {/* Awards */}
      <div className="sitemap-section">
        <h2>Awards & Recognition</h2>
        <div className="underline"></div>
      </div>

      {/* Contact */}
      <div className="sitemap-section">
        <h2>Contact</h2>
        <div className="underline"></div>
      </div>
    </div>
  );
};

export default Sitemap;
