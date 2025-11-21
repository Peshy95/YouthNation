import React from "react";
import "./profile.css";

export default function Profile() {
  return (
    <div className="app">
      <div className="container">

        {/* Top Bar */}
        <header className="top-bar">
          <div className="icon-wrapper">
            <span className="material-symbols-outlined">arrow_back</span>
          </div>

          <h2 className="title">My Profile</h2>

          <div className="settings-wrapper">
            <button className="icon-btn">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>

        <main className="content">

          {/* Profile Header */}
          <section className="profile-header">
            <div className="profile-pic-wrapper">
              <div
                className="profile-pic"
                style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBYIab1y4hO_Ki_KLbYug3dJoyHrFGybeHDP7mBvWCGkMlvwH4G412uMJEOtK9IVZBAQjGHARBqLq1fIVajRJYUgXmkQjSVvIRMNkJjlBce2fMnueN0e3JUYXtynTlUN2GwonyL6vHUdql1hPMd6NV1CJIDtl6OLllwl-tFSM_8szV5mQoVcs-icM4q_ceA4wM4yEFOZpcJK49QiGfvyGaCkJkxHht_CtNWbI57mP2z1lfSGuSF8XDd_dQXO7xKt1TEIQQ4hg0P6qYS")`,
                }}
              ></div>

              <button className="edit-pic-btn">
                <span className="material-symbols-outlined">edit</span>
              </button>
            </div>

            <div className="profile-info">
              <p className="profile-name">Jessica Miller</p>
              <p className="profile-username">@jess_miller</p>
            </div>
          </section>

          {/* Profile Completion */}
          <section className="progress-card">
            <div className="progress-header">
              <p>Profile Completion</p>
              <p className="bold">75%</p>
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "75%" }}></div>
            </div>
          </section>

          {/* Personal Information */}
          <section className="card">
            <div className="card-header">
              <h3>Personal Information</h3>
              <button className="edit-btn">
                <span className="material-symbols-outlined">edit</span> Edit
              </button>
            </div>

            <InfoRow icon="person" label="Full Name" value="Jessica Miller" />
            <InfoRow icon="mail" label="Email Address" value="jess***@email.com" />
            <InfoRow icon="cake" label="Date of Birth" value="October 12, 2005" />
            <InfoRow icon="location_on" label="Location" value="Sunnyvale, CA" />
          </section>

          {/* Interests */}
          <section className="card">
            <div className="card-header">
              <h3>My Interests</h3>
              <button className="edit-btn">
                <span className="material-symbols-outlined">edit</span> Edit
              </button>
            </div>

            <div className="interests">
              {["Volunteering", "Graphic Design", "Sports", "Community", "Coding"].map(
                (tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                )
              )}
            </div>
          </section>

          {/* Activity */}
          <section className="card">
            <div className="card-header">
              <h3>My Activity</h3>
              <a href="#" className="view-all">View All</a>
            </div>

            <Activity
              status="UPCOMING - OCT 28, 2024"
              title="Community Beach Cleanup"
              location="Ocean Beach, CA"
            />

            <Activity
              status="PAST - SEP 15, 2024"
              title="Tree Planting Day"
              location="Golden Gate Park"
            />
          </section>
        </main>
      </div>
    </div>
  );
}

/* ----------- Reusable Components ---------- */

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <div className="info-left">
        <div className="info-icon">
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div>
          <p className="info-label">{label}</p>
          <p className="info-value">{value}</p>
        </div>
      </div>
    </div>
  );
}

function Activity({ status, title, location }) {
  return (
    <div className="activity-item">
      <div className="activity-thumbnail"></div>
      <div className="activity-text">
        <p className="activity-status">{status}</p>
        <p className="activity-title">{title}</p>
        <p className="activity-location">{location}</p>
      </div>
    </div>
  );
}
