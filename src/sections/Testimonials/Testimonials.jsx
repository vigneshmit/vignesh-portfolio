import React, { useState } from 'react';
import { testimonialsData } from '../../data/portfolioData';
import { SectionTitle } from '../../components/common/SectionTitle';
import { TiltCard } from '../../components/ui/TiltCard';
import { 
  Quote, Star, ChevronLeft, ChevronRight, Sparkles 
} from 'lucide-react';
import './Testimonials.scss';

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : testimonialsData.length - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const currentItem = testimonialsData[currentIndex];

  return (
    <section className="testimonials-section section-spacing">
      <div className="container">
        <SectionTitle
          badge="Endorsements &amp; Impact"
          title="What teams &amp; leaders say"
          highlight="about collaborating"
          subtitle="Real feedback from engineering managers, product leaders, and design directors."
          align="center"
        />

        <div className="testimonials-slider-wrapper">
          <TiltCard maxTilt={6} className="testimonial-tilt-box" glowColor="rgba(99, 102, 241, 0.2)">
            <div className="testimonial-card glow-card">
              <div className="testimonial-quote-icon-box">
                <Quote className="quote-icon text-gradient" />
              </div>

              {/* Stars rating */}
              <div className="testimonial-stars">
                {[...Array(currentItem.rating)].map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </div>

              {/* Quote Content */}
              <p className="testimonial-content">
                "{currentItem.content}"
              </p>

              {/* Author Info */}
              <div className="testimonial-author-row">
                <div className="author-avatar font-mono">
                  {currentItem.avatar}
                </div>

                <div className="author-meta">
                  <h4 className="author-name">{currentItem.name}</h4>
                  <div className="author-role font-mono">
                    <span className="role">{currentItem.role}</span>
                    <span className="sep">&bull;</span>
                    <span className="company text-gradient-cyan">{currentItem.company}</span>
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="testimonial-controls">
                <button 
                  className="slider-btn" 
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                  data-cursor="hover"
                >
                  <ChevronLeft />
                </button>

                <div className="slider-dots">
                  {testimonialsData.map((_, idx) => (
                    <span
                      key={idx}
                      className={`slider-dot ${currentIndex === idx ? 'active' : ''}`}
                      onClick={() => setCurrentIndex(idx)}
                    />
                  ))}
                </div>

                <button 
                  className="slider-btn" 
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  data-cursor="hover"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};
