import React from "react";
import "./teams.css";
import { useNavigate } from "react-router-dom";

export default function Teams() {
  const navigate = useNavigate();

  const groups = [
    {
      title: "Women's Representatives",
      description: "Dedicated women leading youth programs and initiatives.",
    },
    {
      title: "Men's Teams",
      description: "Male representatives coordinating sports and mentorship programs.",
    },
    {
      title: "Charity Teams",
      description: "Focused on fundraising and charity drives for the community.",
    },
    {
      title: "Organizing Teams",
      description: "Planning and executing events and workshops for youth engagement.",
    },
    {
      title: "Okoa Team",
      description: "Helping people in need and participating in community work.",
    },
  ];

  return (
    <div className="teams-container">
      <h2 className="teams-title">Our Teams</h2>
      <div className="teams-grid">
        {groups.map((group, index) => (
          <div key={index} className="team-card">
            <h3>{group.title}</h3>
            <p>{group.description}</p>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
