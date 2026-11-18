import React, { useState } from 'react';
import { faqDisclosures } from '../../data/portfolioData';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Disclosures.scss';

export const Disclosures = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const containerRef = useScrollReveal();

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" ref={containerRef} className="editorial-disclosures-section section-spacing">
      <div className="container">
        <div className="disclosures-layout">
          {/* Left Column: Heading */}
          <div className="disclosures-heading-side">
            <h2 className="disclosures-title reveal-fade-up">
              Engineering standards <span className="serif-accent">&amp; disclosures</span>
            </h2>
            <p className="disclosures-sub reveal-fade-up">
              Transparent answers regarding working models, code quality gates, delivery timelines, and intellectual property.
            </p>
          </div>

          {/* Right Column: Accordion Items */}
          <div className="disclosures-accordion-side">
            {faqDisclosures.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx} 
                  className={`disclosure-accordion-row reveal-stagger-card ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleAccordion(idx)}
                >
                  <div className="disclosure-row-header">
                    <h3 className="disclosure-question">{item.question}</h3>
                    <span className={`disclosure-arrow ${isOpen ? 'active' : ''}`}>
                      <ChevronDown size={18} />
                    </span>
                  </div>

                  {isOpen && (
                    <div className="disclosure-row-body">
                      <p className="disclosure-answer">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disclosures;
