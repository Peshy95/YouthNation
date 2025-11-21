import React from "react";
import { useNavigate } from "react-router-dom";
import "./connect.css";

export default function Connect() {
  const navigate = useNavigate();

  return (
    <div className="connect-container">
      <h2 className="connect-title">Connect With Us</h2>
      <p className="connect-subtitle">Reach out, share ideas, or join our community programs.</p>

      <div className="connect-form">
        <input type="text" placeholder="Your Name" className="connect-input" />
        <input type="email" placeholder="Your Email" className="connect-input" />
        <textarea placeholder="Your Message" className="connect-input connect-textarea"></textarea>
        <button className="connect-btn">Send Message</button>
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
