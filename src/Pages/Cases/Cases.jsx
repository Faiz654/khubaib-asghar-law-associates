
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiDollarSign,
  FiBriefcase,
  FiHome,
  FiShield,
} from "react-icons/fi";
import "./Cases.css";

const caseResults = [
  {
    id: "01",
    slug: "personal-injury",
    category: "PERSONAL INJURY",
    title: "Workplace Injury",
    result: "$250K",
    description:
      "Secured substantial compensation for our client following a complex workplace injury claim.",
    icon: <FiDollarSign />,
  },
  {
    id: "02",
    slug: "corporate-dispute",
    category: "CORPORATE LAW",
    title: "Business Dispute",
    result: "$180K",
    description:
      "Successfully resolved a business dispute while protecting our client's commercial interests.",
    icon: <FiBriefcase />,
  },
  {
    id: "03",
    slug: "property-dispute",
    category: "REAL ESTATE",
    title: "Property Dispute",
    result: "$320K",
    description:
      "Achieved a favorable resolution in a complex commercial property dispute.",
    icon: <FiHome />,
  },
  {
    id: "04",
    slug: "criminal-defense",
    category: "CRIMINAL DEFENSE",
    title: "Criminal Defense",
    result: "DISMISSED",
    description:
      "Successfully defended our client against serious criminal allegations, resulting in dismissal.",
    icon: <FiShield />,
  },
];

const Cases = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`cases-section ${isVisible ? "is-visible" : ""}`}
    >
      {/* SAME LADY JUSTICE IMAGE USED IN HERO */}
      <div className="cases-background"></div>

      <div className="cases-overlay"></div>

      <div className="cases-container">

        {/* ================= HEADING ================= */}

        <div className="cases-heading">

          <span className="cases-eyebrow">
            RECENT CASE RESULTS
          </span>

          <div className="cases-heading-line"></div>

          <h2>
            Results That
            <span>Speak For Themselves.</span>
          </h2>

          <p>
            Our attorneys combine experience, strategy, and dedication
            to deliver meaningful results for every client we represent.
          </p>

        </div>

        {/* ================= CASE CARDS ================= */}

        <div className="cases-grid">

          {caseResults.map((item, index) => (
            <Link
              to={`/cases/${item.slug}`}
              className="case-card-link"
              key={item.id}
              aria-label={`View details for ${item.title}`}
            >
              <article
                className="case-card"
                style={{
                  "--delay": `${index * 0.12}s`,
                }}
              >

                {/* CARD CONTENT */}

                <div className="case-card-top">

                  <span className="case-number">
                    {item.id}
                  </span>

                  <div className="case-icon">
                    {item.icon}
                  </div>

                </div>

                <div className="case-card-content">

                  <span className="case-category">
                    {item.category}
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>

                </div>

                {/* RESULT */}

                <div className="case-result">

                  <div>
                    <span>CASE RESULT</span>

                    <strong>
                      {item.result}
                    </strong>
                  </div>

                  <FiArrowUpRight className="case-arrow" />

                </div>

                {/* GOLD HOVER LINE */}

                <span className="case-hover-line"></span>

              </article>
            </Link>
          ))}

        </div>

        {/* ================= BOTTOM ================= */}

        <div className="cases-bottom">

          <span>
            Representative case results. Past results do not
            guarantee future outcomes.
          </span>

        </div>

      </div>
    </section>
  );
};

export default Cases;

