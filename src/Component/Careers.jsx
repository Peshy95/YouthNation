import React from "react";
import { useNavigate } from "react-router-dom";
import "./careers.css";

export default function Careers() {
  const navigate = useNavigate();

  const careers = [
    { title: "Software Developer", location: "Nairobi, Kenya", description: "Join tech companies and start your coding career." },
    { title: "Marketing Specialist", location: "Kampala, Uganda", description: "Work with creative teams to boost brand growth." },
    { title: "Project Manager", location: "Addis Ababa, Ethiopia", description: "Lead projects and coordinate youth initiatives." },
    { title: "Graphic Designer", location: "Dar es Salaam, Tanzania", description: "Design visual content for events and campaigns." },
  ];

  return (
    <div className="careers-container">
      <h2 className="careers-title">Career Opportunities</h2>

      <div className="careers-grid">
        {careers.map((career, index) => (
          <div key={index} className="career-card">
            <h3>{career.title}</h3>
            <p className="career-location">{career.location}</p>
            <p>{career.description}</p>
            <button className="career-btn">Apply Now</button>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
