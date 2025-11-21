import React from "react";
import { useNavigate } from "react-router-dom";
import "./events.css";

export default function Events() {
  const navigate = useNavigate();

  const events = [
    { title: "Community Cleanup", date: "Nov 25, 2025", description: "Join local youths in cleaning up neighborhoods." },
    { title: "Charity Fundraiser", date: "Dec 10, 2025", description: "Participate in raising funds for local schools." },
    { title: "Youth Workshop", date: "Jan 15, 2026", description: "Skill-building workshops for young entrepreneurs." },
    { title: "Sports Tournament", date: "Feb 5, 2026", description: "Compete in basketball, football, and athletics events." },
  ];

  return (
    <div className="events-container">
      <h2 className="events-title">Upcoming Events</h2>

      <div className="events-grid">
        {events.map((event, index) => (
          <div key={index} className="event-card">
            <h3>{event.title}</h3>
            <p className="event-date">{event.date}</p>
            <p>{event.description}</p>
            <button className="event-btn">Join Event</button>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
