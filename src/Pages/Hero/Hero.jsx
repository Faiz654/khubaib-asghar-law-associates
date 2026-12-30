import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import "./Hero.css";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "KHUBAIB ASGHAR LAW ASSOCIATES",
    title: "Justice Backed By",
    highlight: "Experience.",
    description:
      "Strategic legal representation built on integrity, experience, and an unwavering commitment to our clients.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "TRUSTED LEGAL COUNSEL",
    title: "Protecting Your Rights.",
    highlight: "Pursuing Justice.",
    description:
      "From complex disputes to personal matters, our attorneys provide clear advice and powerful representation.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "EXCELLENCE IN LAW",
    title: "Your Case.",
    highlight: "Our Commitment.",
    description:
      "Dedicated legal professionals delivering thoughtful strategies and results-focused representation.",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsAnimating(false);
    }, 100);
  };

  const prevSlide = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setCurrentSlide(
        (prev) => (prev - 1 + slides.length) % slides.length
      );
      setIsAnimating(false);
    }, 100);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="lexora-hero">

      {/* Background Image */}
      <div
        key={slide.id}
        className={`hero-background ${
          isAnimating ? "changing" : ""
        }`}
        style={{
          backgroundImage: `url(${slide.image})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="hero-overlay" />

      {/* Gold Light Effect */}
      <div className="hero-glow" />

      <div className="hero-container">

        {/* Hero Content */}
        <div className="hero-content" key={slide.id}>

          <span className="hero-eyebrow">
            {slide.eyebrow}
          </span>

          <div className="hero-line" />

          <h1>
            {slide.title}
            <span>{slide.highlight}</span>
          </h1>

          <p>{slide.description}</p>

          <div className="hero-buttons">

            <Link
              to="/appointment"
              className="hero-primary-btn"
            >
              <FiCalendar />

              <span>
                Book Consultation
              </span>

              <FiArrowRight className="btn-arrow" />
            </Link>

            <Link
              to="/practice-areas"
              className="hero-secondary-btn"
            >
              Explore Our Practice Areas

              <FiArrowRight />
            </Link>

          </div>

        </div>

      </div>


      {/* Slider Controls */}
      <div className="hero-controls">

        <button
          className="hero-arrow"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <FiChevronLeft />
        </button>

        <div className="hero-dots">

          {slides.map((item, index) => (
            <button
              key={item.id}
              className={`hero-dot ${
                currentSlide === index ? "active" : ""
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}

        </div>

        <button
          className="hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <FiChevronRight />
        </button>

      </div>


      {/* Scroll Indicator */}
      <div className="hero-scroll">

        <span>
          SCROLL TO EXPLORE
        </span>

        <div className="scroll-line">
          <span />
        </div>

      </div>

    </section>
  );
};

export default Hero;
