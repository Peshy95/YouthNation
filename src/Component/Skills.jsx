import React from "react";
import "./skills.css";

export default function Skills() {
  const skills = [
    "Graphic Design",
    "Public Speaking",
    "Web Development",
    "Content Creation",
    "Leadership",
  ];

  return (
    <div className="skills-container">
      <h2>Skills Development Programs</h2>
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div key={i} className="skill-card card-3d">
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}
