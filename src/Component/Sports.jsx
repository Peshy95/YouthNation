import React from "react";
import "./sports.css";

export default function Sports() {
  const sports = [
    { name: "Football Tournaments", description: "Participate in local and national football events." },
    { name: "Basketball Training", description: "Skill-building sessions with professional coaches." },
    { name: "Marathon Challenges", description: "Compete in community and city marathons." },
    { name: "Fitness Bootcamps", description: "Improve strength, stamina, and agility." },
  ];

  return (
    <div className="sports-container">
      <h2 className="sports-title">Sports Programs</h2>
      <div className="sports-grid">
        {sports.map((sport, index) => (
          <div key={index} className="sport-card">
            <h3>{sport.name}</h3>
            <p>{sport.description}</p>
            <button className="sport-btn">Join Program</button>
          </div>
        ))}
      </div>
    </div>
  );
}
