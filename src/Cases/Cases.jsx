
import React, { useEffect, useRef } from "react";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import "./Cases.css";

const cases = [
  {
    number: "01",
    category: "CORPORATE LAW",
    title: "Corporate Acquisition",
    description:
      "Strategic legal representation for a complex multi-party corporate acquisition.",
    image: "/assets/case-1.jpg",
  },
  {
    number: "02",
    category: "CRIMINAL DEFENSE",
    title: "High-Profile Defense",
    description:
      "Focused courtroom representation with a carefully developed defense strategy.",
    image: "/assets/case-2.jpg",
  },
  {
    number: "03",
    category: "REAL ESTATE LAW",
    title: "Property Dispute",
    description:
      "Resolving a complex commercial property dispute through strategic negotiation.",
    image: "/assets/case-3.jpg",
  },
  {
    number: "04",
    category: "FAMILY LAW",
    title: "Family Resolution",
    description:
      "Protecting our client's interests through a sensitive and effective legal approach.",
    image: "/assets/case-4.jpg",
  },
];

const Cases = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("case-show");
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    const elements = section.querySelectorAll(".case-reveal");

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (event) => {
    const cards = document.querySelectorAll(".case-card");

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section
      className="cases-section"
      id="cases"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
    >
      {/* BACKGROUND */}

      <div className="cases-bg"></div>
      <div className="cases-dark"></div>

      <div className="cases-container">

        {/* HEADER */}

        <div className="cases-heading case-reveal">
          <div className="cases-label">
            <span></span>
            SELECTED CASES
            <span></span>
          </div>

          <h2>
            Cases That
            <br />
            <em>Made an Impact.</em>
          </h2>

          <p>
            A selection of matters where experience, precision and
            determination helped our clients move forward.
          </p>
        </div>

        {/* CASE GRID */}

        <div className="cases-grid">

          {cases.map((item, index) => (
            <article
              className={`case-card case-reveal case-delay-${index + 1}`}
              key={item.number}
            >

              {/* IMAGE */}

              <div className="case-image">
                <img src={item.image} alt={item.title} />

                <div className="case-image-overlay"></div>

                <div className="case-number">
                  {item.number}
                </div>

                <div className="case-hover-icon">
                  <FaExternalLinkAlt />
                </div>
              </div>

              {/* CONTENT */}

              <div className="case-content">

                <span className="case-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="case-footer">

                  <span className="case-line"></span>

                  <button className="case-link">
                    View Case
                    <FaArrowRight />
                  </button>

                </div>
              </div>

              {/* SPOTLIGHT */}

              <div className="case-spotlight"></div>

            </article>
          ))}

        </div>

        {/* BOTTOM */}

        <div className="cases-bottom case-reveal">

          <div className="cases-stat">
            <strong>250<span>+</span></strong>
            <small>CASES HANDLED</small>
          </div>

          <div className="cases-stat">
            <strong>98<span>%</span></strong>
            <small>CLIENT SATISFACTION</small>
          </div>

          <div className="cases-stat">
            <strong>15<span>+</span></strong>
            <small>YEARS EXPERIENCE</small>
          </div>

          <button className="all-cases-btn">
            <span>Explore All Cases</span>
            <FaArrowRight />
          </button>

        </div>

      </div>
    </section>
  );
};

export default Cases;

