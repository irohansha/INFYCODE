import React, { useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./WhyChoose.css";

import confusedImg from "../../assets/confused.jpeg";
import focusedImg from "../../assets/focused.jpeg";

const paths = [
  {
    id: "confused",
    image: confusedImg,
    title: "I am Not Sure",
    subtitle: "Talk to an expert and find clarity.",
    actionLabel: "Talk to a Mentor",
    actionPath: "/features/mentorship",
    steps: [
      {
        title: "Book a Session",
        description: "Connect with an expert based on your interests and where you feel stuck.",
      },
      {
        title: "1-on-1 Guidance",
        description: "We understand your strengths, doubts, and learning mindset before suggesting a path.",
      },
      {
        title: "Career Direction",
        description: "Leave with a focused roadmap that matches your goals and current level.",
      },
    ],
  },
  {
    id: "clear",
    image: focusedImg,
    title: "I Know My Path",
    subtitle: "Test your skills and discover your level.",
    actionLabel: "Start Assessment",
    actionPath: "/features/skill-evaluation",
    steps: [
      {
        title: "Take Assessment",
        description: "Answer practical questions designed to measure real understanding, not guesswork.",
      },
      {
        title: "Deep Evaluation",
        description: "Your performance is reviewed to identify confidence areas and improvement gaps.",
      },
      {
        title: "Know Your Level",
        description: "Get placed into the right track so your learning pace and difficulty feel natural.",
      },
    ],
  },
];

function WhyChoose() {
  const navigate = useNavigate();
  const [activePath, setActivePath] = useState("confused");
  const detailPanelRef = useRef(null);

  const activeConfig = useMemo(
    () => paths.find((path) => path.id === activePath) ?? paths[0],
    [activePath]
  );

  const handlePathSelect = (pathId) => {
    setActivePath(pathId);

    window.setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  };

  return (
    <section id="why-choose" className="why">
      <div className="why-shell">
        <p className="why-kicker">Choose your direction</p>
        <h1 className="why-title">Where Do You Stand?</h1>
        <p className="why-sub">
          Pick the experience that matches how you feel today. We will turn it into a clear next step with a cleaner, smoother flow on every device.
        </p>

        <div className="why-card-grid">
          {paths.map((path) => {
            const isActive = activePath === path.id;

            return (
              <button
                key={path.id}
                type="button"
                className={`why-option-card ${isActive ? "active" : ""}`}
                onClick={() => handlePathSelect(path.id)}
              >
                <img src={path.image} alt={path.title} className="why-option-image" />
                <span className="why-chip">{isActive ? "Selected" : "View Path"}</span>
                <div className="why-option-overlay" />
                <div className="why-option-copy">
                  <h3>{path.title}</h3>
                  <p>{path.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="why-detail-panel" ref={detailPanelRef}>
          <div className="why-detail-header">
            <div>
              <p className="why-detail-label">{activeConfig.title}</p>
              <h2 className="why-detail-title">Your next three steps</h2>
            </div>

            <button
              className="why-action-btn"
              type="button"
              onClick={() => navigate(activeConfig.actionPath)}
            >
              {activeConfig.actionLabel}
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="why-steps-grid">
            {activeConfig.steps.map((step, index) => (
              <div className="why-step-card" key={step.title}>
                <div className="why-step-number">{index + 1}</div>
                <div className="why-step-content">
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
