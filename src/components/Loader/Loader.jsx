import React, { useEffect, useState } from "react";
import "./Loader.css";
import logo from "../../assets/infycode-final-logo3.png";

function Loader() {
  const [progress, setProgress] = useState(0);
  const loaderStages = [
    "Loading smarter learning",
    "Preparing premium interface",
    "Starting your Infycode journey",
  ];

  useEffect(() => {
    const duration = 2800;
    const interval = 30;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }

        return Math.min(prev + step, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="loader-container">
      <div className="loader-grid" />
      <div className="loader-orb loader-orb-one" />
      <div className="loader-orb loader-orb-two" />
      <div className="loader-orb loader-orb-three" />
      <div className="loader-streak loader-streak-one" />
      <div className="loader-streak loader-streak-two" />

      <div className="loader-content">
        <div className="loader-badge">Infycode</div>

        <div className="loader-stage">
          <div className="loader-stage-pulse" />
          <div className="loader-stage-ring loader-stage-ring-outer" />
          <div className="loader-stage-ring loader-stage-ring-inner" />
          <div className="loader-logo-shell">
            <img src={logo} alt="Infycode Logo" className="loader-logo" />
          </div>
        </div>

        <h1 className="brand-name">INFYCODE</h1>
        <p className="loader-tagline">
          Premium learning, cleaner navigation, and a smoother experience across every screen.
        </p>

        <div className="loader-status-card">
          <div className="loader-status-row">
            <span>{loaderStages[Math.min(Math.floor(progress / 34), loaderStages.length - 1)]}</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="loading-bar">
            <div className="loading-progress" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="loader-points">
          <span>Courses</span>
          <span>Mentorship</span>
          <span>Career growth</span>
        </div>
      </div>
    </div>
  );
}

export default Loader;
