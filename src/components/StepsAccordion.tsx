"use client";

import { useId, useState } from "react";

interface StepsAccordionProps {
  steps: string[];
  title: string;
  heading: string;
}

export default function StepsAccordion({ steps, title, heading }: StepsAccordionProps) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <div className="steps-accordion">
      <button
        className={`steps-toggle ${open ? "active" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={contentId}
      >
        <span className="steps-title">{title}</span>
        <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      <div id={contentId} className={`steps-content ${open ? "active" : ""}`}>
        <p className="steps-heading">{heading}</p>
        <div className="steps-list">
          {steps.map((step) => (
            <div className="step-item" key={step}>
              <p className="step-formula">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
