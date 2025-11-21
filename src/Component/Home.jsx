import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

export default function Home() {
  return (
    <div className="home-container">

      {/* Navigation */}
      <nav className="navbar">
        <h1 className="logo">Youth Nation</h1>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
           <li><Link to="/teams">Teams</Link></li>
          <li><Link to="/events">Events</Link></li>
          <li><Link to="/sports">Sports</Link></li>
          <li><Link to="/careers">Careers</Link></li>
          <li><Link to="/skills">Skills</Link></li>
          <li><Link to="/connect">Connect</Link></li>
         
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content card-3d">
          <h2>Uniting Youth for a Better Tomorrow</h2>
          <p>
            Join events, discover opportunities, grow your skills, support community
            projects, and connect with youths across the nation.
          </p>
          <button className="cta-btn">Join the Movement</button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h3 className="section-title">What We Offer</h3>
        <div className="categories-grid">
          {[
            { title: "Community Events", desc: "Join cleanup drives, charity events, and youth gatherings." },
            { title: "Sports", desc: "Participate in competitions, training, and fitness programs." },
            { title: "Education & Careers", desc: "Explore mentorship programs, study groups, and career guidance." },
            { title: "Skills Development", desc: "Learn graphic design, coding, public speaking, and more." },
            { title: "Advertise Businesses", desc: "Promote youth-owned businesses and local brands." },
            { title: "Communication Hub", desc: "Connect with others and share ideas freely." },
            { title: "Teams", desc: "Meet our representatives, charity, organizing, and Okoa teams." }, {/* Added Teams */}
          ].map((cat, i) => (
            <div key={i} className="category-card card-3d">
              <h4>{cat.title}</h4>
              <p>{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Youth Nation — Empowering Youth Everywhere</p>
      </footer>

    </div>
  );
}
