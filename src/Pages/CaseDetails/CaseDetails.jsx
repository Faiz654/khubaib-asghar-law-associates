
import React from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import "./CaseDetails.css";

const caseData = {
  "personal-injury": {
    title: "Workplace Injury",
    category: "Personal Injury",
    result: "$250K",
    status: "Successfully Resolved",
    description:
      "Our legal team represented a client following a serious workplace injury and worked to secure fair compensation for the physical, financial, and personal impact of the accident.",
    details:
      "We carefully reviewed the circumstances of the accident, gathered supporting evidence, and developed a focused legal strategy to protect our client's rights and pursue a favorable resolution.",
  },

  "corporate-dispute": {
    title: "Business Dispute",
    category: "Corporate Law",
    result: "$180K",
    status: "Successfully Resolved",
    description:
      "Our legal team represented a business client in a complex dispute involving contractual obligations, financial claims, and commercial interests.",
    details:
      "Through careful negotiation and strategic legal representation, the matter was successfully resolved while protecting our client's business interests.",
  },

  "property-dispute": {
    title: "Property Dispute",
    category: "Real Estate Law",
    result: "$320K",
    status: "Successfully Resolved",
    description:
      "We represented a client in a property dispute involving ownership rights, contractual issues, and financial interests.",
    details:
      "The matter was handled through detailed legal analysis and strategic negotiations, resulting in a favorable resolution for our client.",
  },

  "criminal-defense": {
    title: "Criminal Defense",
    category: "Criminal Defense",
    result: "DISMISSED",
    status: "Successful Defense",
    description:
      "Our defense team represented a client facing serious criminal allegations and worked to protect their legal rights throughout the proceedings.",
    details:
      "After reviewing the evidence and developing a focused defense strategy, our legal team successfully challenged the case and achieved a favorable outcome for the client.",
  },
};

const CaseDetails = () => {
  const { slug } = useParams();

  const caseItem = caseData[slug];

  if (!caseItem) {
    return (
      <section className="case-details-not-found">
        <h1>Case Not Found</h1>

        <Link to="/cases">
          <FiArrowLeft />
          Back to Cases
        </Link>
      </section>
    );
  }

  return (
    <section className="case-details">

      {/* HERO */}

      <div className="case-details-hero">

        <div className="case-details-container">

          <Link
            to="/cases"
            className="case-back-link"
          >
            <FiArrowLeft />
            Back to Cases
          </Link>

          <span className="case-details-eyebrow">
            LEXORA LAW GROUP
          </span>

          <h1>
            {caseItem.title}
          </h1>

          <p>
            {caseItem.category}
          </p>

        </div>

      </div>


      {/* CONTENT */}

      <div className="case-details-container">

        <div className="case-details-grid">

          {/* MAIN CONTENT */}

          <div className="case-details-main">

            <span className="case-details-label">
              CASE OVERVIEW
            </span>

            <h2>
              Strategic Representation.
              <br />
              Successful Resolution.
            </h2>

            <p>
              {caseItem.description}
            </p>

            <p>
              {caseItem.details}
            </p>

          </div>


          {/* RESULT CARD */}

          <div className="case-result-card">

            <span>
              CASE RESULT
            </span>

            <h3>
              {caseItem.result}
            </h3>

            <p>
              {caseItem.status}
            </p>

            <div className="case-result-line"></div>

            <strong>
              Practice Area
            </strong>

            <small>
              {caseItem.category}
            </small>

          </div>

        </div>


        {/* CTA */}

        <div className="case-details-cta">

          <div>
            <span>
              NEED LEGAL REPRESENTATION?
            </span>

            <h2>
              Discuss Your Case With Us.
            </h2>
          </div>

          <Link
            to="/appointment"
            className="case-details-button"
          >
            <FiCalendar />
            Book Consultation
          </Link>

        </div>

      </div>

    </section>
  );
};

export default CaseDetails;
